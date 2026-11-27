"use client"

import { FileCodeIcon, FileTextIcon } from "@/components/icons"
import { TreeView, type TreeNode } from "@/components/ui/tree-view"

const files: TreeNode[] = [
  {
    id: "src",
    name: "src",
    children: [
      {
        id: "app",
        name: "app",
        children: [
          { id: "globals", name: "globals.css", icon: FileCodeIcon },
          { id: "layout", name: "layout.tsx", icon: FileCodeIcon },
          { id: "page", name: "page.tsx", icon: FileCodeIcon },
        ],
      },
      {
        id: "ui",
        name: "components/ui",
        children: [
          { id: "button", name: "button.tsx", icon: FileCodeIcon },
          { id: "data-table", name: "data-table.tsx", icon: FileCodeIcon },
          { id: "tree-view", name: "tree-view.tsx", icon: FileCodeIcon },
        ],
      },
    ],
  },
  {
    id: "docs",
    name: "docs",
    children: [
      { id: "brief", name: "BRIEF-batch-01.md", icon: FileTextIcon },
      { id: "report", name: "REPORT-batch01-part3.md", icon: FileTextIcon },
    ],
  },
  { id: "changelog", name: "CHANGELOG.md", icon: FileTextIcon },
  { id: "package", name: "package.json" },
]

function TreeViewDemo() {
  return (
    <TreeView
      aria-label="Project files"
      items={files}
      defaultExpanded={["src", "ui"]}
      defaultSelected="tree-view"
      className="w-72"
    />
  )
}

export { TreeViewDemo }
