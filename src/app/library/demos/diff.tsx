import { Diff, DiffValue } from "@/components/ui/diff"

import { Row } from "./row"

const before = "Controls are 32px high with 8px corners. Night text uses antonio 200."
const after = "Controls are 28px high with 6px corners. Night text stays at or under antonio 300."

function DiffDemo() {
  return (
    <>
      <Row label="Inline">
        <Diff before={before} after={after} className="w-[36rem] max-w-full" />
      </Row>
      <Row label="Side by side">
        <Diff before={before} after={after} layout="split" className="w-[36rem] max-w-full" />
      </Row>
      <Row label="Value change">
        <div className="flex flex-col gap-2 text-sm">
          <p className="flex items-baseline gap-2">
            <span className="w-28 text-muted-foreground">Control height</span>
            <DiffValue from="32px" to="28px" />
          </p>
          <p className="flex items-baseline gap-2">
            <span className="w-28 text-muted-foreground">Card corners</span>
            <DiffValue from="16px" to="12px" />
          </p>
          <p className="flex items-baseline gap-2">
            <span className="w-28 text-muted-foreground">Owner</span>
            <DiffValue from="Inês Duarte" to="Tomás Amaro" />
          </p>
        </div>
      </Row>
    </>
  )
}

export { DiffDemo }
