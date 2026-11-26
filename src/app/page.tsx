import type { ReactNode } from "react"

import { EyeIcon, MoreHorizontalIcon } from "@/components/icons"
import { ThemeToggle } from "@/components/theme-toggle"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const buttonVariants = [
  { variant: "default", name: "Primary" },
  { variant: "secondary", name: "Secondary" },
  { variant: "ghost", name: "Ghost" },
  { variant: "outline", name: "Outline" },
  { variant: "destructive", name: "Destructive" },
] as const

const buttonSizes = ["sm", "default", "lg"] as const

const modes = ["Day", "Night", "Both"]

const pieces = ["Button", "Field", "Card", "Dialog", "Table"]

const smallCards = [
  { title: "Foundations", body: "13 foundations, from colour to focus." },
  { title: "Library", body: "71 components, built on the foundations." },
  { title: "Releases", body: "Release 1.0 is next. Tag due Fri 4 Dec." },
]

const navItems = ["Overview", "Foundations", "Library", "Releases", "Settings"]

function Section({
  number,
  title,
  children,
}: {
  number: number
  title: string
  children: ReactNode
}) {
  return (
    <section className="grid grid-cols-1 gap-6 border-t border-border py-10 md:grid-cols-[240px_1fr]">
      <h2 className="text-sm font-medium">
        {number}. {title}
      </h2>
      <div className="flex min-w-0 flex-col gap-6">{children}</div>
    </section>
  )
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5">
      <p className="text-xs text-label">{label}</p>
      <div className="flex flex-wrap items-start gap-3">{children}</div>
    </div>
  )
}

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-[calc(1240px+3rem)] px-6 pb-24">
      <header className="flex items-center justify-between py-10">
        <h1 className="text-2xl font-medium tracking-tight">Core pieces</h1>
        <ThemeToggle />
      </header>

      <Section number={1} title="Button">
        {buttonSizes.map((size) => (
          <Row key={size} label={size === "default" ? "Default" : size === "sm" ? "Small" : "Large"}>
            {buttonVariants.map(({ variant, name }) => (
              <Button key={variant} variant={variant} size={size}>
                {name}
              </Button>
            ))}
          </Row>
        ))}
        <Row label="Disabled">
          {buttonVariants.map(({ variant, name }) => (
            <Button key={variant} variant={variant} disabled>
              {name}
            </Button>
          ))}
        </Row>
        <Row label="Icon only">
          {buttonVariants.map(({ variant, name }) => (
            <Button
              key={variant}
              variant={variant}
              size="icon"
              aria-label={`View, ${name}`}
            >
              <EyeIcon />
            </Button>
          ))}
          <Button size="icon" aria-label="View, disabled" disabled>
            <EyeIcon />
          </Button>
        </Row>
      </Section>

      <Section number={2} title="Field">
        <Row label="Label inside">
          <Field label="Name" htmlFor="field-name" className="w-80">
            <Input id="field-name" defaultValue="neutral/control-hover" />
          </Field>
          <Field label="Name" htmlFor="field-disabled" className="w-80">
            <Input
              id="field-disabled"
              defaultValue="neutral/control-hover"
              disabled
            />
          </Field>
        </Row>
        <Row label="Error">
          <Field
            label="Name"
            htmlFor="field-error"
            error="Names cannot have spaces. Use a hyphen."
            className="w-80"
          >
            <Input
              id="field-error"
              defaultValue="neutral/control hover"
              aria-invalid="true"
              aria-describedby="field-error-error"
            />
          </Field>
        </Row>
        <Row label="No label">
          <Input
            aria-label="Search tokens"
            placeholder="Search tokens"
            className="w-80"
          />
          <Input
            aria-label="Search tokens, disabled"
            placeholder="Search tokens"
            className="w-80"
            disabled
          />
        </Row>
      </Section>

      <Section number={3} title="Select">
        <Row label="In a Field">
          <Field label="Mode" htmlFor="select-field" className="w-80">
            <Select defaultValue="Day">
              <SelectTrigger id="select-field">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {modes.map((mode) => (
                  <SelectItem key={mode} value={mode}>
                    {mode}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        </Row>
        <Row label="Plain">
          <Select defaultValue="Day">
            <SelectTrigger aria-label="Mode" className="w-80">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {modes.map((mode) => (
                <SelectItem key={mode} value={mode}>
                  {mode}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select defaultValue="Day" disabled>
            <SelectTrigger aria-label="Mode, disabled" className="w-80">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {modes.map((mode) => (
                <SelectItem key={mode} value={mode}>
                  {mode}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Row>
      </Section>

      <Section number={4} title="Checkbox">
        <Row label="Off, on, disabled">
          <Checkbox aria-label="Off" />
          <Checkbox aria-label="On" defaultChecked />
          <Checkbox aria-label="Disabled, off" disabled />
          <Checkbox aria-label="Disabled, on" defaultChecked disabled />
        </Row>
        <Row label="With a label">
          <div className="flex items-center gap-2">
            <Checkbox id="checkbox-night" defaultChecked />
            <Label htmlFor="checkbox-night">Include Night values</Label>
          </div>
        </Row>
      </Section>

      <Section number={5} title="Switch">
        <Row label="Off, on, disabled">
          <Switch aria-label="Off" />
          <Switch aria-label="On" defaultChecked />
          <Switch aria-label="Disabled, off" disabled />
          <Switch aria-label="Disabled, on" defaultChecked disabled />
        </Row>
        <Row label="With a label">
          <div className="flex items-center gap-2">
            <Switch id="switch-library" defaultChecked />
            <Label htmlFor="switch-library">Show in Library</Label>
          </div>
        </Row>
      </Section>

      <Section number={6} title="Tabs">
        <Tabs defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="pieces">Pieces</TabsTrigger>
            <TabsTrigger value="tokens">Tokens</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="text-muted-foreground">
            Twelve core pieces, in light and dark.
          </TabsContent>
          <TabsContent value="pieces" className="text-muted-foreground">
            Button, Field, Select, Checkbox, Switch, Tabs, Badge, Table, Card,
            Dialog, Menu and Nav item.
          </TabsContent>
          <TabsContent value="tokens" className="text-muted-foreground">
            Every colour, radius and type size lives in one theme file.
          </TabsContent>
        </Tabs>
      </Section>

      <Section number={7} title="Badge">
        <Row label="Variants">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="destructive">Destructive</Badge>
          <Badge variant="outline">Outline</Badge>
        </Row>
      </Section>

      <Section number={8} title="Table">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Piece</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Updated</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pieces.map((piece) => (
              <TableRow key={piece}>
                <TableCell>{piece}</TableCell>
                <TableCell>
                  <Badge>Built</Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">26 Nov</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Section>

      <Section number={9} title="Card">
        <Row label="With action and footer">
          <Card className="w-[400px]">
            <CardHeader>
              <CardTitle>Release 1.0</CardTitle>
              <CardAction>
                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label="Release 1.0 actions"
                      />
                    }
                  >
                    <MoreHorizontalIcon />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-40">
                    <DropdownMenuItem>Rename</DropdownMenuItem>
                    <DropdownMenuItem>Duplicate</DropdownMenuItem>
                    <DropdownMenuItem variant="destructive">
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </CardAction>
            </CardHeader>
            <CardContent>
              71 components and 13 foundations. Tag due Fri 4 Dec.
            </CardContent>
            <CardFooter>
              <Button variant="secondary" size="icon" aria-label="View">
                <EyeIcon />
              </Button>
              <Button>Export</Button>
            </CardFooter>
          </Card>
        </Row>
        <Row label="No footer">
          <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-3">
            {smallCards.map(({ title, body }) => (
              <Card key={title}>
                <CardHeader>
                  <CardTitle>{title}</CardTitle>
                </CardHeader>
                <CardContent>{body}</CardContent>
              </Card>
            ))}
          </div>
        </Row>
      </Section>

      <Section number={10} title="Dialog">
        <Row label="Default, 400 wide">
          <Dialog>
            <DialogTrigger render={<Button />}>New token</DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>New token</DialogTitle>
              </DialogHeader>
              <div className="flex flex-col gap-1.5">
                <Field label="Name" htmlFor="token-name">
                  <Input id="token-name" defaultValue="neutral/control-hover" />
                </Field>
                <div className="grid grid-cols-2 gap-1.5">
                  <Field label="Day" htmlFor="token-day">
                    <Input id="token-day" defaultValue="#E1E1E1" />
                  </Field>
                  <Field label="Night" htmlFor="token-night">
                    <Input id="token-night" defaultValue="#353535" />
                  </Field>
                </div>
              </div>
              <DialogFooter>
                <DialogClose render={<Button variant="secondary" />}>
                  Cancel
                </DialogClose>
                <DialogClose render={<Button />}>Add token</DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </Row>
        <Row label="Small, 320 wide, no close button">
          <Dialog>
            <DialogTrigger render={<Button variant="secondary" />}>
              Delete variant
            </DialogTrigger>
            <DialogContent size="sm">
              <DialogHeader showCloseButton={false}>
                <DialogTitle>Delete variant?</DialogTitle>
              </DialogHeader>
              <DialogDescription>
                This deletes Badge icon only and its 3 examples. This cannot be
                undone.
              </DialogDescription>
              <DialogFooter>
                <DialogClose render={<Button variant="secondary" />}>
                  Cancel
                </DialogClose>
                <DialogClose render={<Button variant="destructive" />}>
                  Delete variant
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </Row>
      </Section>

      <Section number={11} title="Menu">
        <Row label="Dropdown Menu">
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="secondary" />}>
              Token options
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-48">
              <DropdownMenuItem>Rename</DropdownMenuItem>
              <DropdownMenuItem>Duplicate</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem defaultChecked>
                Show in Library
              </DropdownMenuCheckboxItem>
              <DropdownMenuSeparator />
              <DropdownMenuRadioGroup defaultValue="Day">
                {modes.map((mode) => (
                  <DropdownMenuRadioItem key={mode} value={mode}>
                    {mode}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </Row>
      </Section>

      <Section number={12} title="Nav item">
        <nav aria-label="Sections" className="flex w-60 flex-col gap-0.5">
          {navItems.map((item) =>
            item === "Overview" ? (
              <a
                key={item}
                href="#"
                aria-current="page"
                className="flex h-7 items-center rounded-md bg-muted px-2.5 font-medium"
              >
                {item}
              </a>
            ) : (
              <a
                key={item}
                href="#"
                className="flex h-7 items-center rounded-md px-2.5 hover:bg-accent"
              >
                {item}
              </a>
            )
          )}
        </nav>
      </Section>
    </main>
  )
}
