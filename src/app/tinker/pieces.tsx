"use client"

import type { CSSProperties, ReactNode } from "react"
import { cn } from "cn"

import { BellIcon, BoldIcon, CalendarIcon, CircleHelpIcon, DownloadIcon, InfoIcon, ItalicIcon, LinkIcon, MoreHorizontalIcon, PencilIcon, PlusIcon, SearchIcon, SettingsIcon, TrashIcon, TriangleAlertIcon, UserIcon, type IconComponent } from "@/components/icons"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Item, ItemActions, ItemContent, ItemDescription, ItemTitle } from "@/components/ui/item"
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, navigationMenuTriggerStyle } from "@/components/ui/navigation-menu"
import { PageHeader, PageHeaderActions, PageHeaderContent, PageHeaderDescription, PageHeaderRow, PageHeaderTitle } from "@/components/ui/page-header"
import { SearchInput } from "@/components/ui/search-input"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { StatCard } from "@/components/ui/stat-card"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Text } from "@/components/ui/text"
import { Textarea } from "@/components/ui/textarea"
import { Toolbar, ToolbarButton } from "@/components/ui/toolbar"

import type { Value } from "./model"

// The pieces Tinker has settings for, each written by hand: what can be
// changed, how it is drawn from that, and the code it comes to. Only props
// António allows are here, so nothing a setting does can break a mood. A
// piece that is not here still lands, as its own example from the Catalogue.
//
// The same thing has the same key everywhere (label, title, text, options),
// so the words stay when one piece is swapped for another.

type Setting =
  | { key: string; name: string; kind: "text" }
  | { key: string; name: string; kind: "list"; line?: string }
  | { key: string; name: string; kind: "flag" }
  | { key: string; name: string; kind: "choice"; options: Record<string, string> }
type Values = Record<string, Value>
// What marks a piece as the one that is chosen, and places it in its row.
type Tag = { "data-tinker": string; className?: string; style?: CSSProperties }
type Drawn = { values: Values; tag: Tag; alone: boolean; children?: ReactNode }
type Spec = {
  use: string
  name: string
  // inline pieces join a row by themselves; loose ones can be put in one;
  // pairs only share one with other pairs; blocks take a row of their own.
  flow: "inline" | "loose" | "pairs" | "block"
  holds?: boolean
  // Filled as it stands: the one lead of what it is in.
  leads?: (values: Values) => boolean
  settings: Setting[]
  start: Values
  draw: (drawn: Drawn) => ReactNode
  code: (values: Values, inside: string, place: string) => string
}

const icons: Partial<Record<string, IconComponent>> = { plus: PlusIcon, search: SearchIcon, pencil: PencilIcon, trash: TrashIcon, download: DownloadIcon, calendar: CalendarIcon, bell: BellIcon, help: CircleHelpIcon, settings: SettingsIcon, user: UserIcon, link: LinkIcon, bold: BoldIcon, italic: ItalicIcon, more: MoreHorizontalIcon }
const iconNames: Partial<Record<string, string>> = { plus: "PlusIcon", search: "SearchIcon", pencil: "PencilIcon", trash: "TrashIcon", download: "DownloadIcon", calendar: "CalendarIcon", bell: "BellIcon", help: "CircleHelpIcon", settings: "SettingsIcon", user: "UserIcon", link: "LinkIcon", bold: "BoldIcon", italic: "ItalicIcon", more: "MoreHorizontalIcon" }
const iconOptions = { none: "None", plus: "Plus", search: "Search", pencil: "Pencil", trash: "Bin", download: "Download", calendar: "Calendar", bell: "Bell", settings: "Settings", user: "Person", more: "Dots" }

const text = (value: Value | undefined) => (typeof value === "string" ? value : "")
const list = (value: Value | undefined) => (Array.isArray(value) ? value.filter((line) => line.trim()) : [])
const on = (value: Value | undefined) => value === true
// What tells options apart. Two may have the same name, and pieces that keep
// a value need one of their own for each: Lessons, Lessons 2.
const own = (names: string[]) => {
  const taken = new Set<string>()
  return names.map((name) => {
    let value = name
    for (let count = 2; taken.has(value); count++) value = `${name} ${count}`
    taken.add(value)
    return value
  })
}
// The name of each value, for a field that shows the one chosen.
const namesOf = (names: string[]) => Object.fromEntries(own(names).map((value, index) => [value, names[index]]))

// A prop as it is written, or nothing where it is the piece's own default.
const attr = (name: string, value: string | boolean | undefined, usual?: string) =>
  value === undefined || value === "" || value === false || value === usual ? "" : value === true ? ` ${name}` : / ["{}<>]/.test(value) || value.includes('"') ? ` ${name}={${JSON.stringify(value)}}` : ` ${name}="${value}"`
// Words between tags.
const say = (words: string) => (/[{}<>]/.test(words) ? `{${JSON.stringify(words)}}` : words)
const indent = (code: string, by = 1) => code.split("\n").map((line) => (line ? "  ".repeat(by) + line : line)).join("\n")
const wrap = (open: string, inside: string, close: string) => `${open}\n${indent(inside)}\n${close}`

const label: Setting = { key: "label", name: "Label", kind: "text" }
const title: Setting = { key: "title", name: "Title", kind: "text" }
const line: Setting = { key: "text", name: "Text", kind: "text" }
const options: Setting = { key: "options", name: "Options", kind: "list" }
const disabled: Setting = { key: "disabled", name: "Disabled", kind: "flag" }
const small: Setting = { key: "size", name: "Size", kind: "choice", options: { default: "Default", sm: "Small" } }

// A field's width in a row of others. On its own the mood sets it.
const width = (alone: boolean) => (alone ? undefined : "w-56")
const placed = (alone: boolean, place: string) => [width(alone), place].filter(Boolean).join(" ")

function Choices({ options }: { options: string[] }) {
  return (
    <SelectContent>
      {own(options).map((value, index) => (
        <SelectItem key={value} value={value}>
          {options[index]}
        </SelectItem>
      ))}
    </SelectContent>
  )
}

const specs: Spec[] = [
  {
    use: "piece/page-header",
    name: "Page Header",
    flow: "block",
    leads: (values) => text(values.action) !== "",
    settings: [title, line, { key: "action", name: "Main action", kind: "text" }, { key: "second", name: "Other action", kind: "text" }],
    start: { title: "Bookings", text: "", action: "", second: "" },
    draw: ({ values, tag }) => (
      <PageHeader {...tag}>
        <PageHeaderRow>
          <PageHeaderContent>
            <PageHeaderTitle level={2}>{text(values.title)}</PageHeaderTitle>
            {text(values.text) && <PageHeaderDescription>{text(values.text)}</PageHeaderDescription>}
          </PageHeaderContent>
          {(text(values.action) || text(values.second)) && <PageHeaderActions primary={text(values.action) ? { label: text(values.action) } : undefined} secondary={text(values.second) ? [{ label: text(values.second) }] : []} />}
        </PageHeaderRow>
      </PageHeader>
    ),
    code: (values) => {
      const actions = [text(values.action) && `primary={{ label: ${JSON.stringify(text(values.action))} }}`, text(values.second) && `secondary={[{ label: ${JSON.stringify(text(values.second))} }]}`].filter(Boolean)
      const content = wrap("<PageHeaderContent>", [`<PageHeaderTitle>${say(text(values.title))}</PageHeaderTitle>`, text(values.text) && `<PageHeaderDescription>${say(text(values.text))}</PageHeaderDescription>`].filter(Boolean).join("\n"), "</PageHeaderContent>")
      return wrap("<PageHeader>", wrap("<PageHeaderRow>", [content, actions.length && `<PageHeaderActions ${actions.join(" ")} />`].filter(Boolean).join("\n"), "</PageHeaderRow>"), "</PageHeader>")
    },
  },
  {
    use: "piece/text",
    name: "Text",
    flow: "loose",
    settings: [line, { key: "look", name: "Look", kind: "choice", options: { default: "Body", reading: "Reading", title: "Title", strong: "Strong", muted: "Muted", quiet: "Quiet", figure: "Figure" } }],
    start: { text: "Lessons run in small groups, at the hour the tide is right.", look: "default" },
    draw: ({ values, tag }) => (
      <Text variant={text(values.look) as "default"} {...tag}>
        {text(values.text)}
      </Text>
    ),
    code: (values, _, place) => `<Text${attr("variant", text(values.look), "default")}${attr("className", place)}>${say(text(values.text))}</Text>`,
  },
  {
    use: "piece/button",
    name: "Button",
    flow: "inline",
    leads: (values) => text(values.look) === "default",
    settings: [
      label,
      { key: "look", name: "Look", kind: "choice", options: { default: "Filled", secondary: "Secondary", outline: "Outline", ghost: "Ghost", destructive: "Destructive", link: "Link" } },
      { key: "size", name: "Size", kind: "choice", options: { default: "Default", sm: "Small", lg: "Large" } },
      { key: "icon", name: "Icon", kind: "choice", options: iconOptions },
      { key: "bare", name: "Icon only", kind: "flag" },
      disabled,
    ],
    start: { label: "New booking", look: "default", size: "default", icon: "none", bare: false, disabled: false },
    draw: ({ values, tag }) => {
      const Icon = icons[text(values.icon)]
      const bare = on(values.bare) && Icon
      const size = text(values.size) as "default" | "sm" | "lg"
      return (
        <Button variant={text(values.look) as "default"} size={bare ? (size === "default" ? "icon" : `icon-${size}`) : size} disabled={on(values.disabled)} aria-label={bare ? text(values.label) : undefined} {...tag}>
          {Icon && <Icon data-icon={bare ? undefined : "inline-start"} />}
          {!bare && text(values.label)}
        </Button>
      )
    },
    code: (values, _, place) => {
      const icon = iconNames[text(values.icon)]
      const bare = on(values.bare) && icon
      const size = text(values.size)
      const open = `<Button${attr("variant", text(values.look), "default")}${attr("size", bare ? (size === "default" ? "icon" : `icon-${size}`) : size, "default")}${attr("disabled", on(values.disabled))}${bare ? attr("aria-label", text(values.label)) : ""}${attr("className", place)}>`
      if (!icon) return `${open}${say(text(values.label))}</Button>`
      return wrap(open, bare ? `<${icon} />` : `<${icon} data-icon="inline-start" />\n${say(text(values.label))}`, "</Button>")
    },
  },
  {
    use: "piece/badge",
    name: "Badge",
    flow: "inline",
    settings: [label, { key: "look", name: "Look", kind: "choice", options: { secondary: "Secondary", default: "Filled", outline: "Outline", success: "Success", warning: "Warning", info: "Info", destructive: "Destructive" } }],
    start: { label: "Confirmed", look: "secondary" },
    draw: ({ values, tag }) => {
      const look = text(values.look)
      return look === "success" || look === "warning" || look === "info" || look === "destructive" ? (
        <Badge look="status" tone={look} {...tag}>
          {text(values.label)}
        </Badge>
      ) : (
        <Badge variant={look as "default"} {...tag}>
          {text(values.label)}
        </Badge>
      )
    },
    code: (values, _, place) => {
      const look = text(values.look)
      const how = ["success", "warning", "info", "destructive"].includes(look) ? ` look="status" tone="${look}"` : attr("variant", look, "default")
      return `<Badge${how}${attr("className", place)}>${say(text(values.label))}</Badge>`
    },
  },
  {
    use: "piece/avatar",
    name: "Avatar",
    flow: "inline",
    settings: [{ key: "initials", name: "Initials", kind: "text" }, { key: "size", name: "Size", kind: "choice", options: { sm: "Small", default: "Default", lg: "Large" } }],
    start: { initials: "AF", size: "default" },
    draw: ({ values, tag }) => (
      <Avatar size={text(values.size) as "default"} {...tag}>
        <AvatarFallback>{text(values.initials)}</AvatarFallback>
      </Avatar>
    ),
    code: (values, _, place) => wrap(`<Avatar${attr("size", text(values.size), "default")}${attr("className", place)}>`, `<AvatarFallback>${say(text(values.initials))}</AvatarFallback>`, "</Avatar>"),
  },
  {
    use: "piece/menu",
    name: "Menu",
    flow: "inline",
    settings: [label, options, { key: "look", name: "Look", kind: "choice", options: { outline: "Outline", secondary: "Secondary", ghost: "Ghost" } }, { key: "icon", name: "Icon only", kind: "choice", options: { none: "No", more: "Dots", user: "Person", settings: "Settings" } }],
    start: { label: "Actions", options: ["Edit", "Duplicate", "Archive"], look: "outline", icon: "none" },
    draw: ({ values, tag }) => {
      const Icon = icons[text(values.icon)]
      return (
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant={text(values.look) as "outline"} size={Icon ? "icon" : "default"} aria-label={Icon ? text(values.label) : undefined} {...tag} />}>{Icon ? <Icon /> : text(values.label)}</DropdownMenuTrigger>
          <DropdownMenuContent className="w-48">
            {list(values.options).map((option, index) => (
              <DropdownMenuItem key={index}>{option}</DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
    code: (values, _, place) => {
      const icon = iconNames[text(values.icon)]
      const button = `<Button${attr("variant", text(values.look))}${icon ? ` size="icon"${attr("aria-label", text(values.label))}` : ""}${attr("className", place)} />`
      return wrap("<DropdownMenu>", `<DropdownMenuTrigger render={${button}}>${icon ? `<${icon} />` : say(text(values.label))}</DropdownMenuTrigger>\n${wrap("<DropdownMenuContent>", list(values.options).map((option) => `<DropdownMenuItem>${say(option)}</DropdownMenuItem>`).join("\n"), "</DropdownMenuContent>")}`, "</DropdownMenu>")
    },
  },
  {
    use: "piece/navigation-menu",
    name: "Navigation Menu",
    flow: "inline",
    settings: [options],
    start: { options: ["Bookings", "Schools", "Payouts"] },
    draw: ({ values, tag }) => (
      <NavigationMenu aria-label="Links" {...tag} className={cn("flex-none", tag.className)}>
        <NavigationMenuList>
          {list(values.options).map((option, index) => (
            <NavigationMenuItem key={index}>
              <NavigationMenuLink href="#" active={index === 0} className={navigationMenuTriggerStyle()}>
                {option}
              </NavigationMenuLink>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>
    ),
    code: (values, _, place) =>
      wrap(
        `<NavigationMenu aria-label="Links" className="${["flex-none", place].filter(Boolean).join(" ")}">`,
        wrap(
          "<NavigationMenuList>",
          list(values.options)
            .map((option, index) => wrap("<NavigationMenuItem>", `<NavigationMenuLink href="#"${attr("active", index === 0)} className={navigationMenuTriggerStyle()}>${say(option)}</NavigationMenuLink>`, "</NavigationMenuItem>"))
            .join("\n"),
          "</NavigationMenuList>"
        ),
        "</NavigationMenu>"
      ),
  },
  {
    use: "piece/toolbar",
    name: "Toolbar",
    flow: "inline",
    settings: [{ key: "tools", name: "Tools", kind: "choice", options: { app: "Search, bell, help", text: "Bold, italic, link", edit: "Edit, download, bin" } }],
    start: { tools: "app" },
    draw: ({ values, tag }) => (
      <Toolbar key={text(values.tools)} aria-label="Tools" {...tag}>
        {tools[text(values.tools)].map(([icon, name]) => {
          const Icon = icons[icon] ?? SearchIcon
          return (
            <ToolbarButton key={name} size="icon" aria-label={name} tooltip={name}>
              <Icon />
            </ToolbarButton>
          )
        })}
      </Toolbar>
    ),
    code: (values, _, place) => wrap(`<Toolbar aria-label="Tools"${attr("className", place)}>`, tools[text(values.tools)].map(([icon, name]) => wrap(`<ToolbarButton size="icon" aria-label="${name}" tooltip="${name}">`, `<${iconNames[icon]} />`, "</ToolbarButton>")).join("\n"), "</Toolbar>"),
  },
  {
    use: "piece/tabs",
    name: "Tabs",
    flow: "block",
    settings: [options],
    start: { options: ["Lessons", "Instructors", "Payouts"] },
    draw: ({ values, tag }) => {
      const each = list(values.options)
      return (
        <Tabs key={each.join()} defaultValue={each[0]} {...tag}>
          <TabsList>
            {own(each).map((value, index) => (
              <TabsTrigger key={value} value={value}>
                {each[index]}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      )
    },
    code: (values) => wrap(`<Tabs${attr("defaultValue", list(values.options)[0])}>`, wrap("<TabsList>", own(list(values.options)).map((value, index) => `<TabsTrigger${attr("value", value)}>${say(list(values.options)[index])}</TabsTrigger>`).join("\n"), "</TabsList>"), "</Tabs>"),
  },
  {
    use: "piece/segmented-control",
    name: "Segmented Control",
    flow: "inline",
    settings: [options, small],
    start: { options: ["All", "Today", "Pending"], size: "default" },
    draw: ({ values, tag }) => {
      const each = list(values.options)
      return (
        <SegmentedControl key={each.join()} aria-label="Show" defaultValue={each[0]} size={text(values.size) as "default"} {...tag}>
          {own(each).map((value, index) => (
            <SegmentedControlItem key={value} value={value}>
              {each[index]}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      )
    },
    code: (values, _, place) => wrap(`<SegmentedControl aria-label="Show"${attr("defaultValue", list(values.options)[0])}${attr("size", text(values.size), "default")}${attr("className", place)}>`, own(list(values.options)).map((value, index) => `<SegmentedControlItem${attr("value", value)}>${say(list(values.options)[index])}</SegmentedControlItem>`).join("\n"), "</SegmentedControl>"),
  },
  {
    use: "piece/search-input",
    name: "Search Input",
    flow: "inline",
    settings: [label],
    start: { label: "Search bookings" },
    draw: ({ values, tag }) => <SearchInput aria-label={text(values.label)} placeholder={text(values.label)} {...tag} className={cn("w-56", tag.className)} />,
    code: (values, _, place) => `<SearchInput${attr("aria-label", text(values.label))}${attr("placeholder", text(values.label))} className="${["w-56", place].filter(Boolean).join(" ")}" />`,
  },
  {
    use: "piece/input",
    name: "Input",
    flow: "loose",
    settings: [label, line, { key: "placeholder", name: "Example", kind: "text" }, disabled],
    start: { label: "Name", text: "", placeholder: "", disabled: false },
    draw: ({ values, tag, alone }) => (
      <Field data-disabled={on(values.disabled) || undefined} {...tag} className={cn(width(alone), tag.className)}>
        {text(values.label) && <FieldLabel htmlFor={tag["data-tinker"]}>{text(values.label)}</FieldLabel>}
        <Input id={tag["data-tinker"]} aria-label={text(values.label) ? undefined : "No name"} placeholder={text(values.placeholder)} disabled={on(values.disabled)} />
        {text(values.text) && <FieldDescription>{text(values.text)}</FieldDescription>}
      </Field>
    ),
    code: (values, _, place) => wrap(`<Field${attr("className", place)}>`, [text(values.label) && `<FieldLabel>${say(text(values.label))}</FieldLabel>`, `<Input${attr("placeholder", text(values.placeholder))}${attr("disabled", on(values.disabled))} />`, text(values.text) && `<FieldDescription>${say(text(values.text))}</FieldDescription>`].filter(Boolean).join("\n"), "</Field>"),
  },
  {
    use: "piece/textarea",
    name: "Textarea",
    flow: "loose",
    settings: [label, line, { key: "placeholder", name: "Example", kind: "text" }, disabled],
    start: { label: "Notes", text: "", placeholder: "", disabled: false },
    draw: ({ values, tag, alone }) => (
      <Field data-disabled={on(values.disabled) || undefined} {...tag} className={cn(width(alone), tag.className)}>
        {text(values.label) && <FieldLabel htmlFor={tag["data-tinker"]}>{text(values.label)}</FieldLabel>}
        <Textarea id={tag["data-tinker"]} aria-label={text(values.label) ? undefined : "No name"} placeholder={text(values.placeholder)} disabled={on(values.disabled)} />
        {text(values.text) && <FieldDescription>{text(values.text)}</FieldDescription>}
      </Field>
    ),
    code: (values, _, place) => wrap(`<Field${attr("className", place)}>`, [text(values.label) && `<FieldLabel>${say(text(values.label))}</FieldLabel>`, `<Textarea${attr("placeholder", text(values.placeholder))}${attr("disabled", on(values.disabled))} />`, text(values.text) && `<FieldDescription>${say(text(values.text))}</FieldDescription>`].filter(Boolean).join("\n"), "</Field>"),
  },
  {
    use: "piece/select",
    name: "Select",
    flow: "loose",
    settings: [label, options, disabled],
    start: { label: "School", options: ["Ericeira", "Carcavelos", "Sagres"], disabled: false },
    draw: ({ values, tag, alone }) => {
      const each = list(values.options)
      return (
        <Field data-disabled={on(values.disabled) || undefined} {...tag} className={cn(width(alone), tag.className)}>
          {text(values.label) && <FieldLabel htmlFor={tag["data-tinker"]}>{text(values.label)}</FieldLabel>}
          <Select key={each.join()} items={namesOf(each)} defaultValue={each[0]} disabled={on(values.disabled)}>
            <SelectTrigger id={tag["data-tinker"]} aria-label={text(values.label) ? undefined : "No name"} className="w-full">
              <SelectValue />
            </SelectTrigger>
            <Choices options={each} />
          </Select>
        </Field>
      )
    },
    code: (values, _, place) =>
      wrap(
        `<Field${attr("className", place)}>`,
        [
          text(values.label) && `<FieldLabel>${say(text(values.label))}</FieldLabel>`,
          wrap(
            `<Select${new Set(list(values.options)).size < list(values.options).length ? ` items={${JSON.stringify(namesOf(list(values.options)))}}` : ""}${attr("defaultValue", list(values.options)[0])}${attr("disabled", on(values.disabled))}>`,
            `${wrap(`<SelectTrigger className="w-full">`, "<SelectValue />", "</SelectTrigger>")}\n${wrap("<SelectContent>", own(list(values.options)).map((value, index) => `<SelectItem${attr("value", value)}>${say(list(values.options)[index])}</SelectItem>`).join("\n"), "</SelectContent>")}`,
            "</Select>"
          ),
        ]
          .filter(Boolean)
          .join("\n"),
        "</Field>"
      ),
  },
  {
    use: "piece/checkbox",
    name: "Checkbox",
    flow: "inline",
    settings: [label, { key: "checked", name: "Ticked", kind: "flag" }, disabled],
    start: { label: "Send a reminder", checked: true, disabled: false },
    draw: ({ values, tag }) => (
      <Field orientation="horizontal" data-disabled={on(values.disabled) || undefined} {...tag} className={cn("w-auto", tag.className)}>
        <Checkbox key={String(on(values.checked))} id={tag["data-tinker"]} aria-label={text(values.label) ? undefined : "No name"} defaultChecked={on(values.checked)} disabled={on(values.disabled)} />
        {text(values.label) && <FieldLabel htmlFor={tag["data-tinker"]}>{text(values.label)}</FieldLabel>}
      </Field>
    ),
    code: (values, _, place) => wrap(`<Field orientation="horizontal" className="${["w-auto", place].filter(Boolean).join(" ")}">`, [`<Checkbox${attr("defaultChecked", on(values.checked))}${attr("disabled", on(values.disabled))} />`, text(values.label) && `<FieldLabel>${say(text(values.label))}</FieldLabel>`].filter(Boolean).join("\n"), "</Field>"),
  },
  {
    use: "piece/switch",
    name: "Switch",
    flow: "inline",
    settings: [label, { key: "checked", name: "On", kind: "flag" }, small, disabled],
    start: { label: "Weather holds", checked: true, size: "default", disabled: false },
    draw: ({ values, tag }) => (
      <Field orientation="horizontal" data-disabled={on(values.disabled) || undefined} {...tag} className={cn("w-auto", tag.className)}>
        <Switch key={String(on(values.checked))} id={tag["data-tinker"]} size={text(values.size) as "default"} aria-label={text(values.label) ? undefined : "No name"} defaultChecked={on(values.checked)} disabled={on(values.disabled)} />
        {text(values.label) && <FieldLabel htmlFor={tag["data-tinker"]}>{text(values.label)}</FieldLabel>}
      </Field>
    ),
    code: (values, _, place) => wrap(`<Field orientation="horizontal" className="${["w-auto", place].filter(Boolean).join(" ")}">`, [`<Switch${attr("size", text(values.size), "default")}${attr("defaultChecked", on(values.checked))}${attr("disabled", on(values.disabled))} />`, text(values.label) && `<FieldLabel>${say(text(values.label))}</FieldLabel>`].filter(Boolean).join("\n"), "</Field>"),
  },
  {
    use: "piece/item",
    name: "Item",
    flow: "block",
    settings: [title, line, { key: "end", name: "At the end", kind: "choice", options: { none: "Nothing", switch: "Switch", badge: "Badge", button: "Button" } }, { key: "label", name: "Its label", kind: "text" }, { key: "look", name: "Look", kind: "choice", options: { default: "Default", outline: "Outline" } }],
    start: { title: "Weather holds", text: "The evening before a lesson.", end: "switch", label: "", look: "outline" },
    draw: ({ values, tag }) => {
      const end = text(values.end)
      return (
        <Item variant={text(values.look) as "default"} {...tag}>
          <ItemContent>
            <ItemTitle>{text(values.title)}</ItemTitle>
            {text(values.text) && <ItemDescription>{text(values.text)}</ItemDescription>}
          </ItemContent>
          {end !== "none" && <ItemActions>{end === "switch" ? <Switch aria-label={text(values.title)} defaultChecked /> : end === "badge" ? <Badge variant="secondary">{text(values.label) || "New"}</Badge> : <Button variant="outline">{text(values.label) || "Open"}</Button>}</ItemActions>}
        </Item>
      )
    },
    code: (values) => {
      const end = text(values.end)
      const last = end === "switch" ? `<Switch${attr("aria-label", text(values.title))} defaultChecked />` : end === "badge" ? `<Badge variant="secondary">${say(text(values.label) || "New")}</Badge>` : `<Button variant="outline">${say(text(values.label) || "Open")}</Button>`
      return wrap(`<Item${attr("variant", text(values.look), "default")}>`, [wrap("<ItemContent>", [`<ItemTitle>${say(text(values.title))}</ItemTitle>`, text(values.text) && `<ItemDescription>${say(text(values.text))}</ItemDescription>`].filter(Boolean).join("\n"), "</ItemContent>"), end !== "none" && wrap("<ItemActions>", last, "</ItemActions>")].filter(Boolean).join("\n"), "</Item>")
    },
  },
  {
    use: "piece/stat-card",
    name: "Stat Card",
    flow: "pairs",
    settings: [label, { key: "value", name: "Number", kind: "text" }, { key: "change", name: "Change", kind: "text" }, { key: "down", name: "Going down", kind: "flag" }],
    start: { label: "Lessons", value: "336", change: "12%", down: false },
    draw: ({ values, tag }) => <StatCard label={text(values.label)} value={text(values.value)} change={text(values.change) ? { value: text(values.change), direction: on(values.down) ? "down" : "up" } : undefined} {...tag} className={cn("w-full", tag.className)} />,
    code: (values) => `<StatCard${attr("label", text(values.label))}${attr("value", text(values.value))}${text(values.change) ? ` change={{ value: ${JSON.stringify(text(values.change))}, direction: "${on(values.down) ? "down" : "up"}" }}` : ""} className="w-full" />`,
  },
  {
    use: "piece/table",
    name: "Table",
    flow: "block",
    settings: [{ key: "columns", name: "Columns", kind: "list" }, { key: "rows", name: "Rows", kind: "list", line: "A comma between cells" }, { key: "bordered", name: "Frame", kind: "flag" }],
    start: { columns: ["School", "Next lesson", "Lessons"], rows: ["Ericeira, Today 16:00, 6", "Carcavelos, Friday 09:30, 4", "Sagres, Sunday 11:00, 1"], bordered: true },
    draw: ({ values, tag }) => {
      const columns = list(values.columns)
      const rows = list(values.rows).map((row) => row.split(",").map((cell) => cell.trim()))
      const figures = columns.map((_, at) => rows.length > 0 && rows.every((row) => /^[€£$]?\d[\d.,%]*$/.test(row[at] ?? "")))
      return (
        <Table bordered={on(values.bordered)} {...tag}>
          <TableHeader>
            <TableRow>
              {columns.map((column, at) => (
                <TableHead key={at} className={figures[at] ? "text-right" : undefined}>
                  {column}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row, index) => (
              <TableRow key={index}>
                {columns.map((_, at) => (
                  <TableCell key={at} className={figures[at] ? "text-right tabular-nums" : undefined}>
                    {row[at]}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )
    },
    code: (values) => {
      const columns = list(values.columns)
      const rows = list(values.rows).map((row) => row.split(",").map((cell) => cell.trim()))
      const figure = (at: number) => rows.length > 0 && rows.every((row) => /^[€£$]?\d[\d.,%]*$/.test(row[at] ?? ""))
      return wrap(
        `<Table${attr("bordered", on(values.bordered))}>`,
        `${wrap("<TableHeader>", wrap("<TableRow>", columns.map((column, at) => `<TableHead${figure(at) ? ` className="text-right"` : ""}>${say(column)}</TableHead>`).join("\n"), "</TableRow>"), "</TableHeader>")}\n${wrap(
          "<TableBody>",
          rows.map((row) => wrap("<TableRow>", columns.map((_, at) => `<TableCell${figure(at) ? ` className="text-right tabular-nums"` : ""}>${say(row[at] ?? "")}</TableCell>`).join("\n"), "</TableRow>")).join("\n"),
          "</TableBody>"
        )}`,
        "</Table>"
      )
    },
  },
  {
    use: "piece/alert",
    name: "Alert",
    flow: "block",
    settings: [title, line, { key: "look", name: "Look", kind: "choice", options: { default: "Default", warning: "Warning", destructive: "Destructive" } }],
    start: { title: "Strong wind on Friday", text: "Morning lessons in Ericeira may move.", look: "default" },
    draw: ({ values, tag }) => (
      <Alert variant={text(values.look) as "default"} {...tag}>
        {text(values.look) === "default" ? <InfoIcon /> : <TriangleAlertIcon />}
        <AlertTitle>{text(values.title)}</AlertTitle>
        {text(values.text) && <AlertDescription>{text(values.text)}</AlertDescription>}
      </Alert>
    ),
    code: (values) => wrap(`<Alert${attr("variant", text(values.look), "default")}>`, [text(values.look) === "default" ? "<InfoIcon />" : "<TriangleAlertIcon />", `<AlertTitle>${say(text(values.title))}</AlertTitle>`, text(values.text) && `<AlertDescription>${say(text(values.text))}</AlertDescription>`].filter(Boolean).join("\n"), "</Alert>"),
  },
  {
    use: "piece/card",
    name: "Card",
    flow: "pairs",
    holds: true,
    settings: [title, line, { key: "look", name: "Box", kind: "choice", options: { default: "As the mood says", box: "Always" } }, small],
    start: { title: "Next lesson", text: "", look: "default", size: "default" },
    draw: ({ values, tag, children }) => (
      <Card look={text(values.look) as "default"} size={text(values.size) as "default"} {...tag}>
        {(text(values.title) || text(values.text)) && (
          <CardHeader>
            {text(values.title) && <CardTitle>{text(values.title)}</CardTitle>}
            {text(values.text) && <CardDescription>{text(values.text)}</CardDescription>}
          </CardHeader>
        )}
        <CardContent data-holds={tag["data-tinker"]} className="flex flex-col gap-4">
          {children}
        </CardContent>
      </Card>
    ),
    code: (values, inside) =>
      wrap(
        `<Card${attr("look", text(values.look), "default")}${attr("size", text(values.size), "default")}>`,
        [
          (text(values.title) || text(values.text)) && wrap("<CardHeader>", [text(values.title) && `<CardTitle>${say(text(values.title))}</CardTitle>`, text(values.text) && `<CardDescription>${say(text(values.text))}</CardDescription>`].filter(Boolean).join("\n"), "</CardHeader>"),
          inside && wrap(`<CardContent className="flex flex-col gap-4">`, inside, "</CardContent>"),
        ]
          .filter(Boolean)
          .join("\n"),
        "</Card>"
      ),
  },
  {
    use: "piece/dialog",
    name: "Dialog",
    flow: "block",
    holds: true,
    leads: (values) => text(values.action) !== "",
    settings: [title, line, { key: "action", name: "Main action", kind: "text" }, { key: "second", name: "Other action", kind: "text" }],
    start: { title: "New instructor", text: "", action: "Add instructor", second: "Cancel" },
    // The window as it stands open, in its place on the page, so what is in it can be chosen.
    draw: ({ values, tag, children }) => (
      <Dialog>
        <div data-surface="overlay" {...tag} className={cn("mx-auto grid w-full max-w-sm gap-4 rounded-xl bg-popover p-4 text-sm text-popover-foreground shadow-paper", tag.className)}>
          <DialogHeader>
            <DialogTitle>{text(values.title)}</DialogTitle>
            {text(values.text) && <DialogDescription>{text(values.text)}</DialogDescription>}
          </DialogHeader>
          <div data-holds={tag["data-tinker"]} className="flex flex-col gap-4">
            {children}
          </div>
          {(text(values.action) || text(values.second)) && (
            <DialogFooter>
              {text(values.second) && <Button variant="secondary">{text(values.second)}</Button>}
              {text(values.action) && <Button>{text(values.action)}</Button>}
            </DialogFooter>
          )}
        </div>
      </Dialog>
    ),
    code: (values, inside) =>
      wrap(
        "<Dialog>",
        `<DialogTrigger render={<Button variant="outline" />}>${say(text(values.title) || "Open")}</DialogTrigger>\n${wrap(
          "<DialogContent>",
          [
            wrap("<DialogHeader>", [`<DialogTitle>${say(text(values.title))}</DialogTitle>`, text(values.text) && `<DialogDescription>${say(text(values.text))}</DialogDescription>`].filter(Boolean).join("\n"), "</DialogHeader>"),
            inside && wrap(`<div className="flex flex-col gap-4">`, inside, "</div>"),
            (text(values.action) || text(values.second)) && wrap("<DialogFooter>", [text(values.second) && `<DialogClose render={<Button variant="secondary" />}>${say(text(values.second))}</DialogClose>`, text(values.action) && `<DialogClose render={<Button />}>${say(text(values.action))}</DialogClose>`].filter(Boolean).join("\n"), "</DialogFooter>"),
          ]
            .filter(Boolean)
            .join("\n"),
          "</DialogContent>"
        )}`,
        "</Dialog>"
      ),
  },
]

const tools: Record<string, [string, string][]> = {
  app: [["search", "Search"], ["bell", "Notifications"], ["help", "Help"]],
  text: [["bold", "Bold"], ["italic", "Italic"], ["link", "Link"]],
  edit: [["pencil", "Edit"], ["download", "Download"], ["trash", "Delete"]],
}

const specOf = new Map(specs.map((spec) => [spec.use, spec]))

export { indent, list, placed, specOf, specs, text, wrap }
export type { Drawn, Setting, Spec, Tag, Values }
