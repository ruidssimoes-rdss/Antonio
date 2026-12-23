// The blocks rule, written once: the Blocks page, a block's Copy prompt and
// /llms.txt all read it from here (docs/blocks.md says how each is checked).

// The token rule every page and prompt shares.
const tokensRule = "Tokens only: colours, sizes, radii and shadows come from the theme. No new values."

const habitsIntro = "Blocks follow five habits, so an improved piece flows into every block on its own:"

const blockHabits = [
  "Blocks import pieces and never paste their code in.",
  "No one-off styling inside blocks: only layout classes (flex, grid, gap, padding, margin, sizes, position, alignment). A block that needs something new gets it as a piece change.",
  "Piece APIs stay stable: props are added, never renamed or removed.",
  "Every block has a quick visual check, so a piece change that shifts a block shows up at once.",
  "The page's mood sets the look: a block names its mood through its frame (App Shell, Course Frame, Reading or Focused Column, Site Column) and takes its width, sizes and gaps from it.",
]

// The habits as a numbered list, for prompts and /llms.txt.
const habitsList = (indent = "") => blockHabits.map((habit, index) => `${indent}${index + 1}. ${habit}`).join("\n")

export { tokensRule, habitsIntro, habitsList }
