import { TerminalIcon } from "@/components/icons"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block"

// A titled code block of terminal lines with its copy button, for Get
// started and its install page.
function Commands({ title, lines, className }: { title: string; lines: string[]; className?: string }) {
  const value = lines.join("\n")
  return (
    <CodeBlock size="sm" className={className}>
      <CodeBlockHeader>
        <CodeBlockTitle>
          <TerminalIcon />
          {title}
        </CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={value} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent>{value}</CodeBlockContent>
    </CodeBlock>
  )
}

export { Commands }
