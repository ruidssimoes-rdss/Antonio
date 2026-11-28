import { AspectRatio } from "@/components/ui/aspect-ratio"

import { Row } from "./row"

const ratios = [
  { label: "16:9", ratio: 16 / 9, width: "w-64", text: "Ericeira cover" },
  { label: "1:1", ratio: 1, width: "w-40", text: "School logo" },
  { label: "9:16", ratio: 9 / 16, width: "w-32", text: "Instructor photo" },
  { label: "21:9", ratio: 21 / 9, width: "w-full max-w-md", text: "Baleal banner" },
] as const

function AspectRatioDemo() {
  return (
    <>
    {ratios.map(({ label, ratio, width, text }) => (
      <Row key={label} label={label}>
        <div className={width}>
          <AspectRatio ratio={ratio} className="rounded-lg bg-muted">
            <div className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">
              {text}
            </div>
          </AspectRatio>
        </div>
      </Row>
    ))}
    </>
  )
}

export { AspectRatioDemo }
