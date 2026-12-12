import { ChevronDownIcon, EyeIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"

import { Row } from "./row"

const buttonVariants = [
  { variant: "default", name: "Primary" },
  { variant: "secondary", name: "Secondary" },
  { variant: "ghost", name: "Ghost" },
  { variant: "outline", name: "Outline" },
  { variant: "destructive", name: "Destructive" },
] as const

// Default first: the page opens on the size most screens use.
const buttonSizes = ["default", "sm", "xs", "lg"] as const
const sizeNames = { xs: "Extra small", sm: "Small", default: "Default", lg: "Large" } as const

function ButtonDemo() {
  return (
    <>
    {buttonSizes.map((size) => (
      <Row key={size} label={sizeNames[size]}>
        {buttonVariants.map(({ variant, name }) => (
          <Button key={variant} variant={variant} size={size}>
            {name}
          </Button>
        ))}
      </Row>
    ))}
    <Row label="Chip: set, empty, needs attention" id="chip">
      <Button variant="chip" aria-haspopup="listbox">
        Board hire
        <ChevronDownIcon data-icon="inline-end" />
      </Button>
      <Button variant="chip" empty aria-haspopup="listbox">
        Add an extra
        <ChevronDownIcon data-icon="inline-end" />
      </Button>
      <Button variant="chip" attention aria-haspopup="listbox">
        Choose a school
        <ChevronDownIcon data-icon="inline-end" />
      </Button>
    </Row>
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
    </>
  )
}

export { ButtonDemo }
