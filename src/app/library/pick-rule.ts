// One line that settles Autocomplete, Combobox and Search Input, shared by
// their Library pages, /llms.txt and the agent skill.
const pickRule =
  "Which one: Autocomplete keeps free text, Combobox picks from a closed or creatable set, Search Input queries a view or a global index."

// The same for setting text: Prose, Text and Code Block.
const textRule =
  "Which one: Text for the interface's own lines (a hint, a caption, a figure), Prose for long writing that arrives as Markdown (an article, a policy, help), Code Block for code or a raw record people copy."

// Where a one-line cut goes: TruncateLine's cut prop.
const cutRule =
  "Where it cuts: keep the part that tells lines apart. The end for titles and messages (the default), the middle for file names (the last part and extension stay), the start for paths (the file at the end stays)."

export { pickRule, textRule, cutRule }
