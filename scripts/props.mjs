// Writes src/app/library/props.json: every exported component in
// src/components/ui with its own props, read from the source itself. For
// each prop: its name, its type as written, its default (from the
// component's own defaults or the cva defaultVariants), whether it is
// required, and one line taken from the comment above it in the source.
// What a component also takes from the element or primitive underneath it
// (React.ComponentProps<"div">, a Base UI part's Props) is kept as one
// line. Runs before every build, so the tables never drift from the code.
import { readdirSync, readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import ts from "typescript"

const root = join(import.meta.dirname, "..")
const dir = join(root, "src/components/ui")

const oneLine = (text) => text.replace(/\s+/g, " ").trim()

// Source comments give lengths as bare numbers ("below 768", "44 tall");
// the tables are public copy, so a length gets its px. Only numbers of two
// digits or more in a length's place: after below, under or a, or before
// tall, wide, above, of room, clear, once, a panel or another length.
function withUnits(text) {
  return text
    .replace(/\s*\(added\)/g, "")
    .replace(/\b([Bb]elow|[Uu]nder|[Ff]rom) (a )?(\d{2,4})\b(?!\s*(px|%|ms))/g, "$1 $2$3px")
    .replace(/\b(\d{2,4})\b(?=\s+(tall|wide|above|of room|clear|once|panel))/g, "$1px")
    .replace(/\b(\d{2,4}) (\(default\)|or \d)/g, "$1px $2")
    .replace(/\bor (\d{2,4})\b(?!px)/g, "or $1px")
    .replace(/(\d{2,4})pxpx/g, "$1px")
}

// The comment above a prop, as one sentence: the first sentence of the
// comment, or its first line when the sentence runs on.
function noteOf(node, source) {
  const ranges = ts.getLeadingCommentRanges(source.text, node.getFullStart()) ?? []
  const text = ranges
    .map((range) => source.text.slice(range.pos, range.end))
    .map((comment) =>
      comment
        .replace(/^\/\*\*?|\*\/$/g, "")
        .split("\n")
        .map((line) => line.replace(/^\s*(\/\/|\*)\s?/, ""))
        .join(" ")
    )
    .join(" ")
  const flat = oneLine(text)
  if (!flat) return ""
  const sentence = withUnits(flat.match(/^(.+?[.!?])(\s|$)/)?.[1] ?? flat)
  return sentence.length > 160 ? `${sentence.slice(0, 157).replace(/\s+\S*$/, "")}...` : sentence
}

// cva(base, { variants, defaultVariants }) declared in the file, by name.
function variantsIn(source) {
  const found = {}
  const visit = (node) => {
    if (
      ts.isVariableDeclaration(node) &&
      node.initializer &&
      ts.isCallExpression(node.initializer) &&
      node.initializer.expression.getText(source) === "cva"
    ) {
      const options = node.initializer.arguments[1]
      const props = {}
      const defaults = {}
      if (options && ts.isObjectLiteralExpression(options)) {
        for (const option of options.properties) {
          if (!ts.isPropertyAssignment(option) || !ts.isObjectLiteralExpression(option.initializer)) continue
          const key = option.name.getText(source)
          if (key === "variants") {
            for (const variant of option.initializer.properties) {
              if (!ts.isPropertyAssignment(variant) || !ts.isObjectLiteralExpression(variant.initializer)) continue
              const values = variant.initializer.properties
                .filter(ts.isPropertyAssignment)
                .map((value) => value.name.getText(source).replace(/^["']|["']$/g, ""))
              props[variant.name.getText(source).replace(/^["']|["']$/g, "")] = {
                values,
                note: noteOf(variant, source),
              }
            }
          }
          if (key === "defaultVariants") {
            for (const value of option.initializer.properties) {
              if (ts.isPropertyAssignment(value)) defaults[value.name.getText(source)] = value.initializer.getText(source).replace(/^["']|["']$/g, "")
            }
          }
        }
      }
      found[node.name.getText(source)] = { props, defaults }
    }
    ts.forEachChild(node, visit)
  }
  visit(source)
  return found
}

// Local type aliases and interfaces, by name, to follow a props type that
// is declared beside the component.
function typesIn(source) {
  const found = {}
  for (const statement of source.statements) {
    if (ts.isTypeAliasDeclaration(statement)) found[statement.name.text] = statement.type
    if (ts.isInterfaceDeclaration(statement)) found[statement.name.text] = statement
  }
  return found
}

function propsOfType(type, source, context, out, seen = new Set()) {
  if (!type) return
  if (ts.isParenthesizedTypeNode(type)) return propsOfType(type.type, source, context, out, seen)
  if (ts.isIntersectionTypeNode(type)) {
    for (const part of type.types) propsOfType(part, source, context, out, seen)
    return
  }
  if (ts.isTypeLiteralNode(type) || ts.isInterfaceDeclaration(type)) {
    if (ts.isInterfaceDeclaration(type)) {
      for (const clause of type.heritageClauses ?? []) for (const base of clause.types) out.extends.push(oneLine(base.getText(source)))
    }
    for (const member of type.members) {
      if (!ts.isPropertySignature(member) || !member.name) continue
      const name = member.name.getText(source).replace(/^["']|["']$/g, "")
      if (out.props.some((prop) => prop.name === name)) continue
      out.props.push({
        name,
        type: oneLine(member.type ? member.type.getText(source) : "unknown"),
        required: !member.questionToken,
        description: noteOf(member, source),
      })
    }
    return
  }
  if (ts.isTypeReferenceNode(type)) {
    const name = type.typeName.getText(source)
    // VariantProps<typeof buttonVariants>: the cva variants as props.
    if (name === "VariantProps" && type.typeArguments?.[0] && ts.isTypeQueryNode(type.typeArguments[0])) {
      const cva = context.variants[type.typeArguments[0].exprName.getText(source)]
      if (cva) {
        for (const [prop, { values, note }] of Object.entries(cva.props)) {
          if (out.props.some((entry) => entry.name === prop)) continue
          out.props.push({ name: prop, type: values.map((value) => `"${value}"`).join(" | "), required: false, description: note, cvaDefault: cva.defaults[prop] })
        }
      }
      return
    }
    // AsChild<...>: the wrapped props, plus asChild.
    if (name === "AsChild" && type.typeArguments?.[0]) {
      propsOfType(type.typeArguments[0], source, context, out, seen)
      if (!out.props.some((prop) => prop.name === "asChild")) {
        out.props.push({ name: "asChild", type: "boolean", required: false, description: "Renders its one child element with this piece's look and behaviour instead of its own element." })
      }
      return
    }
    // Omit<X, "a" | "b">: X without those names.
    if ((name === "Omit" || name === "Partial") && type.typeArguments?.[0]) {
      const inner = { props: [], extends: [] }
      propsOfType(type.typeArguments[0], source, context, inner, seen)
      const omitted = name === "Omit" ? (type.typeArguments[1]?.getText(source).match(/["']([^"']+)["']/g) ?? []).map((text) => text.slice(1, -1)) : []
      for (const prop of inner.props) if (!omitted.includes(prop.name)) out.props.push(name === "Partial" ? { ...prop, required: false } : prop)
      for (const base of inner.extends) out.extends.push(omitted.length ? `${base} (without ${omitted.join(", ")})` : base)
      return
    }
    const local = context.types[name]
    if (local && !seen.has(name)) {
      seen.add(name)
      return propsOfType(local, source, context, out, seen)
    }
    out.extends.push(oneLine(type.getText(source)))
    return
  }
  out.extends.push(oneLine(type.getText(source)))
}

// The defaults written in the component's own parameter list.
function defaultsOf(parameter, source) {
  const defaults = {}
  if (parameter && ts.isObjectBindingPattern(parameter.name)) {
    for (const element of parameter.name.elements) {
      if (!element.initializer || element.dotDotDotToken) continue
      const name = (element.propertyName ?? element.name).getText(source)
      defaults[name] = oneLine(element.initializer.getText(source))
    }
  }
  return defaults
}

// What "also takes" reads as for the people using the piece.
function extendsLine(list) {
  const plain = [...new Set(list)].map((text) => {
    const element = text.match(/^React\.ComponentProps(?:WithoutRef)?<"([a-z0-9]+)">$/)
    if (element) return `<${element[1]}>`
    return text.replace(/^React\./, "")
  })
  return plain.join(", ")
}

function componentsIn(file) {
  const path = join(dir, file)
  const source = ts.createSourceFile(path, readFileSync(path, "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  const context = { variants: variantsIn(source), types: typesIn(source) }

  const exported = new Set()
  for (const statement of source.statements) {
    if (ts.isExportDeclaration(statement) && statement.exportClause && ts.isNamedExports(statement.exportClause) && !statement.isTypeOnly) {
      for (const element of statement.exportClause.elements) if (!element.isTypeOnly) exported.add((element.propertyName ?? element.name).text)
    }
    const modifiers = ts.canHaveModifiers(statement) ? ts.getModifiers(statement) : undefined
    if (modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword)) {
      if (ts.isFunctionDeclaration(statement) && statement.name) exported.add(statement.name.text)
    }
  }

  const components = []
  const consider = (name, fn) => {
    if (!exported.has(name) || !/^[A-Z]/.test(name)) return
    const parameter = fn.parameters[0]
    const out = { props: [], extends: [] }
    if (parameter?.type) propsOfType(parameter.type, source, context, out)
    const defaults = defaultsOf(parameter, source)
    const props = out.props.map(({ cvaDefault, ...prop }) => ({
      ...prop,
      description: prop.description || shared[prop.name] || "",
      default: defaults[prop.name] ?? (cvaDefault !== undefined ? `"${cvaDefault}"` : undefined),
    }))
    components.push({ name, props, also: extendsLine(out.extends) })
  }

  for (const statement of source.statements) {
    if (ts.isFunctionDeclaration(statement) && statement.name) consider(statement.name.text, statement)
    if (ts.isVariableStatement(statement)) {
      for (const declaration of statement.declarationList.declarations) {
        const init = declaration.initializer
        if (init && (ts.isArrowFunction(init) || ts.isFunctionExpression(init))) consider(declaration.name.getText(source), init)
      }
    }
  }
  return components
}

// A line for the props every piece shares, when the source has no comment
// above them: the same meaning everywhere, so one line each.
const shared = {
  className: "Classes added to the piece's outer element.",
  variant: "Which of the piece's looks it takes.",
  size: "Which of the piece's sizes it takes.",
  children: "The content.",
  "aria-label": "The name read out by screen readers when there is no visible label.",
  disabled: "Turns the control off: it cannot be focused or changed.",
  value: "The current value, to control it. Pair it with its change handler.",
  defaultValue: "The value it starts with, when you do not control it.",
  onValueChange: "Called with the new value on every change.",
  open: "Whether it is open, to control it. Pair it with onOpenChange.",
  defaultOpen: "Whether it starts open, when you do not control it.",
  onOpenChange: "Called with the new open state.",
  placeholder: "The quiet text shown while it is empty.",
  orientation: "Lays it out in a row (horizontal) or a column (vertical).",
  label: "The visible label.",
  labels: "Its built-in words, to translate or reword them.",
  title: "The title.",
  description: "The line under the title.",
  id: "The element's id.",
  invalid: "Marks it as failing validation: the error edge and aria-invalid.",
  onSelect: "Called when an item is chosen.",
  side: "Which side of its trigger it opens on.",
  align: "How it lines up with its trigger or its row.",
  name: "The field's name in a submitted form.",
  showCloseButton: "Shows the close button in the corner.",
  asChild: "Renders its one child element with this piece's look and behaviour instead of its own element.",
}

const files = readdirSync(dir).filter((file) => file.endsWith(".tsx")).sort()
const all = {}
for (const file of files) {
  const components = componentsIn(file)
  if (components.length) all[file.replace(/\.tsx$/, "")] = components
}

writeFileSync(join(root, "src/app/library/props.json"), `${JSON.stringify(all, null, 1)}\n`)
const count = Object.values(all).flat()
console.log(`props: ${count.length} components, ${count.reduce((sum, c) => sum + c.props.length, 0)} props`)
