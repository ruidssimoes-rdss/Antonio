import { Link } from "@/components/ui/link"

import { Row } from "./row"

function LinkDemo() {
  return (
    <div className="flex w-lg max-w-full flex-col gap-8">
      <Row label="Inline, in running text">
        <p className="text-sm leading-5 text-muted-foreground">
          Every piece follows the <Link href="#">Foundations</Link>, so a change to a token reaches the whole{" "}
          <Link href="#">Library</Link> at once.
        </p>
      </Row>
      <Row label="Standalone, with an arrow">
        <div className="flex flex-col gap-3 text-sm">
          <Link variant="standalone" href="#">
            Read the release notes
          </Link>
          <Link variant="standalone" href="#">
            See all 104 pieces
          </Link>
        </div>
      </Row>
      <Row label="External: opens a new tab">
        <div className="flex flex-col gap-3 text-sm">
          <p className="leading-5 text-muted-foreground">
            The icons come from{" "}
            <Link href="https://iconmcp.com" external>
              IconMCP
            </Link>
            , vendored into the kit.
          </p>
          <Link variant="standalone" href="https://ui.shadcn.com" external>
            shadcn/ui docs
          </Link>
        </div>
      </Row>
    </div>
  )
}

export { LinkDemo }
