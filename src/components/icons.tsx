import type { SVGProps } from "react"

// Vendored from iconmcp. 16 grid, 1.25 stroke, currentColor.
type IconProps = SVGProps<SVGSVGElement>

function Icon({ children, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  )
}

function CheckIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2.75 8.5 L6.25 12 L13.25 4.5" />
    </Icon>
  )
}

function ChevronDownIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5.875 3.75 L10.125 8 L5.875 12.25" transform="rotate(90 8 8)" />
    </Icon>
  )
}

function ChevronUpIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5.875 3.75 L10.125 8 L5.875 12.25" transform="rotate(-90 8 8)" />
    </Icon>
  )
}

function ChevronRightIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5.875 3.75 L10.125 8 L5.875 12.25" />
    </Icon>
  )
}

function CloseIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <line x1="3.75" y1="3.75" x2="12.25" y2="12.25" />
      <line x1="12.25" y1="3.75" x2="3.75" y2="12.25" />
    </Icon>
  )
}

function MoreHorizontalIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="3" cy="8" r="1.25" fill="currentColor" stroke="none" />
      <circle cx="8" cy="8" r="1.25" fill="currentColor" stroke="none" />
      <circle cx="13" cy="8" r="1.25" fill="currentColor" stroke="none" />
    </Icon>
  )
}

function EyeIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2 8 C3.4 5.2 5.6 3.75 8 3.75 C10.4 3.75 12.6 5.2 14 8 C12.6 10.8 10.4 12.25 8 12.25 C5.6 12.25 3.4 10.8 2 8 Z" />
      <circle cx="8" cy="8" r="2.25" />
    </Icon>
  )
}

function MinusIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <line x1="2.75" y1="8" x2="13.25" y2="8" />
    </Icon>
  )
}

// iconmcp's circle, drawn small and filled: the dot for radio items.
function CircleIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="8" cy="8" r="3" fill="currentColor" stroke="none" />
    </Icon>
  )
}

function SunIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="8" cy="8" r="2.75" />
      <line x1="8" y1="3.25" x2="8" y2="2" />
      <line x1="11.359" y1="4.641" x2="12.243" y2="3.757" />
      <line x1="12.75" y1="8" x2="14" y2="8" />
      <line x1="11.359" y1="11.359" x2="12.243" y2="12.243" />
      <line x1="8" y1="12.75" x2="8" y2="14" />
      <line x1="4.641" y1="11.359" x2="3.757" y2="12.243" />
      <line x1="3.25" y1="8" x2="2" y2="8" />
      <line x1="4.641" y1="4.641" x2="3.757" y2="3.757" />
    </Icon>
  )
}

function MoonIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M13.5 9.5 A5.75 5.75 0 1 1 6.5 2.5 A5 5 0 0 0 13.5 9.5 Z" />
    </Icon>
  )
}

export {
  CheckIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  ChevronRightIcon,
  CloseIcon,
  MoreHorizontalIcon,
  EyeIcon,
  MinusIcon,
  CircleIcon,
  SunIcon,
  MoonIcon,
}
