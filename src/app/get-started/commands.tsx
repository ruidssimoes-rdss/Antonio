import { AiSparkleFilledIcon, TerminalIcon } from "@/components/icons"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block"

// A titled code block of terminal lines with its copy button, for Get
// started and its install page. As a prompt it wraps and carries the agent
// icon.
function Commands({
  title,
  lines,
  prompt = false,
  className,
}: {
  title: string
  lines: string[]
  prompt?: boolean
  className?: string
}) {
  const value = lines.join("\n")
  return (
    <CodeBlock size="sm" className={className}>
      <CodeBlockHeader>
        <CodeBlockTitle>
          {prompt ? <AiSparkleFilledIcon /> : <TerminalIcon />}
          {title}
        </CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={value} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent wrap={prompt}>{value}</CodeBlockContent>
    </CodeBlock>
  )
}

export { Commands }
