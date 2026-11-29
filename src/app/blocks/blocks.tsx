import type { ComponentType } from "react"

import {
  PasswordFieldIcon,
  type IconComponent,
} from "@/components/icons"
import { SignInBlock } from "@/components/blocks/sign-in"

// A block's props when it has states the stage switches between.
type BlockProps = { state?: string; onStateChange?: (state: string) => void }

type Block = {
  slug: string
  name: string
  // When the block was added or last visibly changed (yyyy-mm-dd): the New
  // or Updated tag shows for 30 days after it.
  added?: string
  updated?: string
  icon: IconComponent
  description: string
  // Its one file, in src/components/blocks.
  file: string
  Block: ComponentType<BlockProps>
  // States the stage's toolbar switches between, first is the default.
  states?: { value: string; label: string }[]
  use: string[]
}

// In the order they were added.
const blocks: Block[] = [
  {
    slug: "sign-in",
    name: "Sign in",
    added: "2026-11-29",
    icon: PasswordFieldIcon,
    description: "Sign in, sign up and reset password, with the brand on top and an error on a wrong password.",
    file: "src/components/blocks/sign-in.tsx",
    Block: SignInBlock as ComponentType<BlockProps>,
    states: [
      { value: "sign-in", label: "Sign in" },
      { value: "sign-up", label: "Sign up" },
      { value: "reset", label: "Reset" },
    ],
    use: [
      "The one screen before an app, on its own page with nothing around it.",
      "Keep the error under the field it is about, and say what to do next.",
    ],
  },
]

function getBlock(slug: string) {
  return blocks.find((block) => block.slug === slug)
}

export { blocks, getBlock }
export type { Block, BlockProps }
