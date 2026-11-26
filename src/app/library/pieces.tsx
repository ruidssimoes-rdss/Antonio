import type { ComponentType } from "react"

import {
  BadgeDemo,
  ButtonDemo,
  CardDemo,
  CheckboxDemo,
  DialogDemo,
  FieldDemo,
  MenuDemo,
  NavItemDemo,
  SelectDemo,
  SwitchDemo,
  TableDemo,
  TabsDemo,
} from "./demos"

type Piece = {
  slug: string
  name: string
  description: string
  Demo: ComponentType
  code: string
  use: string[]
}

const pieces: Piece[] = [
  {
    slug: "button",
    name: "Button",
    description: "Starts an action. Five kinds, three sizes, and an icon only form.",
    Demo: ButtonDemo,
    code: `import { EyeIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"

<Button>Save</Button>
<Button variant="secondary">Cancel</Button>
<Button variant="ghost" size="icon" aria-label="View">
  <EyeIcon />
</Button>`,
    use: [
      "Primary for the one main action on a screen. One per view.",
      "Secondary for everything else, including Cancel, written as the word.",
      "Ghost inside rows, title pills and toolbars, where a fill would be loud.",
      "Destructive only for actions that delete or cannot be undone.",
    ],
  },
  {
    slug: "field",
    name: "Field",
    description: "A text input with its label inside the box, and an error line when needed.",
    Demo: FieldDemo,
    code: `import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

<Field label="Name" htmlFor="name">
  <Input id="name" />
</Field>

<Field label="Name" htmlFor="name" error="Names cannot have spaces.">
  <Input id="name" aria-invalid="true" aria-describedby="name-error" />
</Field>`,
    use: [
      "Any value someone types: names, numbers, colours.",
      "A plain Input with no visible label only for search, with an aria-label.",
      "The error line says what is wrong and how to fix it.",
    ],
  },
  {
    slug: "select",
    name: "Select",
    description: "Picks one value from a short list. Opens 4 below its box, same width.",
    Demo: SelectDemo,
    code: `import {
  Select,
  SelectContent,
  SelectFieldTrigger,
  SelectItem,
  SelectValue,
} from "@/components/ui/select"

<Select defaultValue="Day">
  <SelectFieldTrigger id="mode" label="Mode">
    <SelectValue />
  </SelectFieldTrigger>
  <SelectContent>
    <SelectItem value="Day">Day</SelectItem>
    <SelectItem value="Night">Night</SelectItem>
  </SelectContent>
</Select>`,
    use: [
      "One choice from about 3 to 10 options.",
      "In a form, use SelectFieldTrigger so it matches a Field.",
      "For 2 options that switch something on or off, use a Switch.",
    ],
  },
  {
    slug: "checkbox",
    name: "Checkbox",
    description: "Turns one option on or off in a list or form. Checked is the solid square.",
    Demo: CheckboxDemo,
    code: `import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

<div className="flex items-center gap-2">
  <Checkbox id="night" defaultChecked />
  <Label htmlFor="night">Include Night values</Label>
</div>`,
    use: [
      "Choices that are saved later, with the rest of a form.",
      "Picking several rows in a Table.",
      "For a setting that applies straight away, use a Switch.",
    ],
  },
  {
    slug: "switch",
    name: "Switch",
    description: "Turns a setting on or off, straight away. A rounded rectangle, no tick.",
    Demo: SwitchDemo,
    code: `import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

<div className="flex items-center gap-2">
  <Switch id="library" defaultChecked />
  <Label htmlFor="library">Show in Library</Label>
</div>`,
    use: [
      "Settings that take effect the moment they change.",
      "Always with a label, visible or aria-label.",
    ],
  },
  {
    slug: "tabs",
    name: "Tabs",
    description: "Switches between views of the same thing, in place.",
    Demo: TabsDemo,
    code: `import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

<Tabs defaultValue="overview">
  <TabsList>
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="tokens">Tokens</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">...</TabsContent>
  <TabsContent value="tokens">...</TabsContent>
</Tabs>`,
    use: [
      "2 to 5 views of one subject, where only one shows at a time.",
      "Not for moving between pages. That is the Nav item.",
    ],
  },
  {
    slug: "badge",
    name: "Badge",
    description: "A short status or label next to something else.",
    Demo: BadgeDemo,
    code: `import { Badge } from "@/components/ui/badge"

<Badge>Built</Badge>
<Badge variant="destructive">Failed</Badge>`,
    use: [
      "One or two words of status in a row, card or title.",
      "Destructive only for states that need attention.",
      "Never as a button. Badges do not do anything when clicked.",
    ],
  },
  {
    slug: "table",
    name: "Table",
    description: "Rows of records with the same columns.",
    Demo: TableDemo,
    code: `import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Piece</TableHead>
      <TableHead>Status</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>Button</TableCell>
      <TableCell><Badge>Built</Badge></TableCell>
    </TableRow>
  </TableBody>
</Table>`,
    use: [
      "Lists that people scan, compare or sort.",
      "Numbers align right. Secondary columns in body grey.",
    ],
  },
  {
    slug: "card",
    name: "Card",
    description: "A white box with a grey title pill, plain body text and optional actions.",
    Demo: CardDemo,
    code: `import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

<Card>
  <CardHeader>
    <CardTitle>Release 1.0</CardTitle>
    <CardAction>{/* a Ghost icon button */}</CardAction>
  </CardHeader>
  <CardContent>Tag due Fri 4 Dec.</CardContent>
  <CardFooter>
    <Button variant="secondary">Cancel</Button>
    <Button>Export</Button>
  </CardFooter>
</Card>`,
    use: [
      "One thing with a title: a summary, a setting group, a record.",
      "The action in the pill is for the card itself, like a more menu.",
      "Footer actions sit at the end, Secondary before Primary.",
    ],
  },
  {
    slug: "dialog",
    name: "Dialog",
    description: "A Card that floats over the page, for a short task or a confirmation.",
    Demo: DialogDemo,
    code: `import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

<Dialog>
  <DialogTrigger render={<Button />}>New token</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>New token</DialogTitle>
    </DialogHeader>
    {/* fields */}
    <DialogFooter>
      <DialogClose render={<Button variant="secondary" />}>Cancel</DialogClose>
      <DialogClose render={<Button />}>Add token</DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
    use: [
      "A task of a few fields that should not leave the page.",
      "Confirming something that cannot be undone: size sm, no close button.",
      "Not for long forms or reading. Those get their own page.",
    ],
  },
  {
    slug: "menu",
    name: "Menu",
    description: "A list of actions that opens from a button.",
    Demo: MenuDemo,
    code: `import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

<DropdownMenu>
  <DropdownMenuTrigger render={<Button variant="secondary" />}>
    Options
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>Rename</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
    use: [
      "Actions that do not need to be on screen all the time.",
      "Delete goes last, after a separator.",
      "Explanations go in a tooltip, not in the menu.",
    ],
  },
  {
    slug: "nav-item",
    name: "Nav item",
    description: "A link in a side list. The current page sits on the grey pill.",
    Demo: NavItemDemo,
    code: `<a
  href="/library"
  aria-current="page"
  className="flex h-7 items-center rounded-md bg-muted px-2.5 font-medium"
>
  Library
</a>
<a href="/foundations" className="flex h-7 items-center rounded-md px-2.5 hover:bg-accent">
  Foundations
</a>`,
    use: [
      "Moving between pages in a side list, like this Library.",
      "The current page gets aria-current and the pill.",
    ],
  },
]

function getPiece(slug: string) {
  return pieces.find((piece) => piece.slug === slug)
}

export { pieces, getPiece }
export type { Piece }
