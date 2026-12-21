import type { ReactNode } from "react"

import { StarterDetailActivity, StarterDetailInspector } from "@/components/blocks/starter-detail"

// What a board can dock in an app screen's aside: parts the blocks export,
// under the title the aside shows. A screen that takes an aside takes any
// of these, so the same page can be tried with each beside it.
const asideParts: { key: string; label: string; content: () => ReactNode }[] = [
  { key: "details", label: "Details", content: () => <StarterDetailInspector /> },
  { key: "activity", label: "Activity", content: () => <StarterDetailActivity /> },
]

export { asideParts }
