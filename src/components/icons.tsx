import type { JSX, SVGProps } from "react"

// Vendored from iconmcp. 16 grid, 1.25 stroke, currentColor.
type IconProps = SVGProps<SVGSVGElement>

type IconComponent = (props: IconProps) => JSX.Element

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

function AlignCenterIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <line x1="2.25" y1="3.25" x2="13.75" y2="3.25" />
      <line x1="4.75" y1="6.375" x2="11.25" y2="6.375" />
      <line x1="2.25" y1="9.625" x2="13.75" y2="9.625" />
      <line x1="4.75" y1="12.75" x2="11.25" y2="12.75" />
    </Icon>
  )
}

function AlignLeftIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <line x1="2.25" y1="3.25" x2="13.75" y2="3.25" />
      <line x1="2.25" y1="6.375" x2="9.75" y2="6.375" />
      <line x1="2.25" y1="9.625" x2="13.75" y2="9.625" />
      <line x1="2.25" y1="12.75" x2="9.75" y2="12.75" />
    </Icon>
  )
}

function AlignRightIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <line x1="2.25" y1="3.25" x2="13.75" y2="3.25" />
      <line x1="6.25" y1="6.375" x2="13.75" y2="6.375" />
      <line x1="2.25" y1="9.625" x2="13.75" y2="9.625" />
      <line x1="6.25" y1="12.75" x2="13.75" y2="12.75" />
    </Icon>
  )
}

function ArrowDownIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform="rotate(90 8 8)">
        <line x1="2.75" y1="8" x2="13.25" y2="8" />
        <path d="M8.5 3.25 L13.25 8 L8.5 12.75" />
      </g>
    </Icon>
  )
}

function ArrowLeftIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform="rotate(180 8 8)">
        <line x1="2.75" y1="8" x2="13.25" y2="8" />
        <path d="M8.5 3.25 L13.25 8 L8.5 12.75" />
      </g>
    </Icon>
  )
}

function ArrowRightIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <line x1="2.75" y1="8" x2="13.25" y2="8" />
      <path d="M8.5 3.25 L13.25 8 L8.5 12.75" />
    </Icon>
  )
}

function ArrowUpIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform="rotate(-90 8 8)">
        <line x1="2.75" y1="8" x2="13.25" y2="8" />
        <path d="M8.5 3.25 L13.25 8 L8.5 12.75" />
      </g>
    </Icon>
  )
}

function ArrowUpRightIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <line x1="3.5" y1="12.5" x2="12.5" y2="3.5" />
      <path d="M6 3.5 L12.5 3.5 L12.5 10" />
    </Icon>
  )
}

function BoldIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4.25 2.75 H8.75 A2.625 2.625 0 0 1 8.75 8 H4.25 Z" />
      <path d="M4.25 8 H9.5 A2.625 2.625 0 0 1 9.5 13.25 H4.25 Z" />
    </Icon>
  )
}

function BookOpenIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M8 4 C6.5 3 4.5 2.75 2 2.75 V12.25 C4.5 12.25 6.5 12.5 8 13.5 C9.5 12.5 11.5 12.25 14 12.25 V2.75 C11.5 2.75 9.5 3 8 4 Z" />
      <line x1="8" y1="4" x2="8" y2="13.5" />
    </Icon>
  )
}

function BookmarkIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5.75 2.25 L10.25 2.25 C11.355 2.25 12.25 3.145 12.25 4.25 L12.25 13.75 L8 10.5 L3.75 13.75 L3.75 4.25 C3.75 3.145 4.645 2.25 5.75 2.25 Z" />
    </Icon>
  )
}

function BoxIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M8.37 1.943 L13.32 4.526 C13.584 4.664 13.75 4.937 13.75 5.235 L13.75 10.765 C13.75 11.063 13.584 11.336 13.32 11.474 L8.37 14.057 C8.138 14.178 7.862 14.178 7.63 14.057 L2.68 11.474 C2.416 11.336 2.25 11.063 2.25 10.765 L2.25 5.235 C2.25 4.937 2.416 4.664 2.68 4.526 L7.63 1.943 C7.862 1.822 8.138 1.822 8.37 1.943 Z" />
      <path d="M2.382 4.819 L8 7.75 L13.618 4.819" />
      <line x1="8" y1="7.75" x2="8" y2="14.125" />
    </Icon>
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

function ChevronLeftIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5.875 3.75 L10.125 8 L5.875 12.25" transform="rotate(180 8 8)" />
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

function ChevronUpIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5.875 3.75 L10.125 8 L5.875 12.25" transform="rotate(-90 8 8)" />
    </Icon>
  )
}

function ChevronsUpDownIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4.75 6 L8 2.75 L11.25 6" />
      <path d="M4.75 10 L8 13.25 L11.25 10" />
    </Icon>
  )
}

function CircleAlertIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="8" cy="8" r="6" />
      <line x1="8" y1="5.25" x2="8" y2="8.75" />
      <circle cx="8" cy="11.15" r="0.55" fill="currentColor" stroke="none" />
    </Icon>
  )
}

function CircleCheckIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="8" cy="8" r="6" />
      <path d="M5.25 8.25 L7.25 10.25 L10.75 6.25" />
    </Icon>
  )
}

function CircleDashedIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M13.88 9.196 A6 6 0 0 1 13.003 11.312" />
      <path d="M11.312 13.003 A6 6 0 0 1 9.196 13.88" />
      <path d="M6.804 13.88 A6 6 0 0 1 4.688 13.003" />
      <path d="M2.997 11.312 A6 6 0 0 1 2.12 9.196" />
      <path d="M2.12 6.804 A6 6 0 0 1 2.997 4.688" />
      <path d="M4.688 2.997 A6 6 0 0 1 6.804 2.12" />
      <path d="M9.196 2.12 A6 6 0 0 1 11.312 2.997" />
      <path d="M13.003 4.688 A6 6 0 0 1 13.88 6.804" />
    </Icon>
  )
}

// iconmcp's radio button ring. It has no centre dot yet (requested).
function CircleDotIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="8" cy="8" r="4.75" />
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

function CircleUserIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="8" cy="8" r="6" />
      <circle cx="8" cy="6.25" r="2" />
      <path d="M4.25 12.75 C5.1 11.3 6.45 10.5 8 10.5 C9.55 10.5 10.9 11.3 11.75 12.75" />
    </Icon>
  )
}

function ClockIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="8" cy="8" r="6" />
      <path d="M8 4.75 L8 8 L10.5 9.5" />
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

function CopyIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="5.25" y="5.25" width="8.5" height="8.5" rx="2" />
      <path d="M3.5 10.75 L2.875 10.75 C2.53 10.75 2.25 10.47 2.25 10.125 L2.25 4.25 C2.25 3.145 3.145 2.25 4.25 2.25 L10.125 2.25 C10.47 2.25 10.75 2.53 10.75 2.875 L10.75 3.5" />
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

function FileArchiveIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5.25 2 L9 2 L12.75 5.75 L12.75 12 C12.75 13.105 11.855 14 10.75 14 L5.25 14 C4.145 14 3.25 13.105 3.25 12 L3.25 4 C3.25 2.895 4.145 2 5.25 2 Z" />
      <path d="M9 2 L9 4.75 C9 5.302 9.448 5.75 10 5.75 L12.75 5.75" />
      <line x1="6.5" y1="2" x2="6.5" y2="8.25" />
      <rect x="5.25" y="8.25" width="2.5" height="3.5" rx="0.8" />
    </Icon>
  )
}

function FileCodeIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5.25 2 L9 2 L12.75 5.75 L12.75 12 C12.75 13.105 11.855 14 10.75 14 L5.25 14 C4.145 14 3.25 13.105 3.25 12 L3.25 4 C3.25 2.895 4.145 2 5.25 2 Z" />
      <path d="M9 2 L9 4.75 C9 5.302 9.448 5.75 10 5.75 L12.75 5.75" />
      <path d="M6.75 7.75 L5.25 9.5 L6.75 11.25" />
      <path d="M9.25 7.75 L10.75 9.5 L9.25 11.25" />
    </Icon>
  )
}

function FileIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5.25 2 L9 2 L12.75 5.75 L12.75 12 C12.75 13.105 11.855 14 10.75 14 L5.25 14 C4.145 14 3.25 13.105 3.25 12 L3.25 4 C3.25 2.895 4.145 2 5.25 2 Z" />
      <path d="M9 2 L9 4.75 C9 5.302 9.448 5.75 10 5.75 L12.75 5.75" />
    </Icon>
  )
}

function FileSearchIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M7.75 14 L5.25 14 C4.145 14 3.25 13.105 3.25 12 L3.25 4 C3.25 2.895 4.145 2 5.25 2 L9 2 L12.75 5.75 L12.75 7.25" />
      <path d="M9 2 L9 4.75 C9 5.302 9.448 5.75 10 5.75 L12.75 5.75" />
      <path d="M9.25 11.25 A2 2 0 1 1 13.25 11.25 A2 2 0 1 1 9.25 11.25 Z M12.75 12.75 L14.25 14.25" />
    </Icon>
  )
}

function FileTextIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5.25 2 L9 2 L12.75 5.75 L12.75 12 C12.75 13.105 11.855 14 10.75 14 L5.25 14 C4.145 14 3.25 13.105 3.25 12 L3.25 4 C3.25 2.895 4.145 2 5.25 2 Z" />
      <path d="M9 2 L9 4.75 C9 5.302 9.448 5.75 10 5.75 L12.75 5.75" />
      <line x1="5.5" y1="5.75" x2="7" y2="5.75" />
      <line x1="5.5" y1="8.5" x2="10.5" y2="8.5" />
      <line x1="5.5" y1="11" x2="10.5" y2="11" />
    </Icon>
  )
}

function FileWarningIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5.25 2 L9 2 L12.75 5.75 L12.75 12 C12.75 13.105 11.855 14 10.75 14 L5.25 14 C4.145 14 3.25 13.105 3.25 12 L3.25 4 C3.25 2.895 4.145 2 5.25 2 Z" />
      <path d="M9 2 L9 4.75 C9 5.302 9.448 5.75 10 5.75 L12.75 5.75" />
      <line x1="8" y1="7" x2="8" y2="9.25" />
      <circle cx="8" cy="11.5" r="0.55" fill="currentColor" stroke="none" />
    </Icon>
  )
}

function GitBranchIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <line x1="4.75" y1="2" x2="4.75" y2="9.5" />
      <circle cx="4.75" cy="11.25" r="1.75" />
      <circle cx="11.25" cy="4.75" r="1.75" />
      <path d="M11.25 6.5 A4.75 4.75 0 0 1 6.5 11.25" />
    </Icon>
  )
}

function HomeIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3.234 6.15 L6.734 3.286 C7.47 2.683 8.53 2.683 9.266 3.286 L12.766 6.15 C13.231 6.53 13.5 7.098 13.5 7.698 L13.5 11.5 C13.5 12.605 12.605 13.5 11.5 13.5 L4.5 13.5 C3.395 13.5 2.5 12.605 2.5 11.5 L2.5 7.698 C2.5 7.098 2.769 6.53 3.234 6.15 Z" />
      <path d="M6.25 13.5 L6.25 11.2 C6.25 10.537 6.787 10 7.45 10 L8.55 10 C9.213 10 9.75 10.537 9.75 11.2 L9.75 13.5" />
    </Icon>
  )
}

function InfoIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="8" cy="8" r="6" />
      <line x1="8" y1="7.25" x2="8" y2="11" />
      <circle cx="8" cy="4.85" r="0.55" fill="currentColor" stroke="none" />
    </Icon>
  )
}

function ItalicIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <line x1="7" y1="2.75" x2="12" y2="2.75" />
      <line x1="4" y1="13.25" x2="9" y2="13.25" />
      <line x1="9.5" y1="2.75" x2="6.5" y2="13.25" />
    </Icon>
  )
}

function LayersIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M8.381 2.206 L12.701 4.547 C13.26 4.849 13.26 5.651 12.701 5.953 L8.381 8.294 C8.143 8.422 7.857 8.422 7.619 8.294 L3.299 5.953 C2.74 5.651 2.74 4.849 3.299 4.547 L7.619 2.206 C7.857 2.078 8.143 2.078 8.381 2.206 Z" />
      <path d="M2 8 L8 11.25 L14 8" />
      <path d="M2 10.75 L8 14 L14 10.75" />
    </Icon>
  )
}

function LibraryIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <line x1="2.75" y1="2.25" x2="2.75" y2="13.75" />
      <line x1="5.75" y1="2.25" x2="5.75" y2="13.75" />
      <path d="M8.769 3.276 L10.233 2.849 C10.657 2.725 11.1 2.968 11.225 3.392 L13.775 12.106 C13.899 12.531 13.656 12.975 13.231 13.099 L11.767 13.526 C11.343 13.65 10.9 13.407 10.775 12.983 L8.225 4.269 C8.101 3.844 8.344 3.4 8.769 3.276 Z" />
    </Icon>
  )
}

// The spinner. Spinner adds the spin class through className.
function Loader2Icon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M14 8 A6 6 0 1 1 8 2" />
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

function MoonIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M13.5 9.5 A5.75 5.75 0 1 1 6.5 2.5 A5 5 0 0 0 13.5 9.5 Z" />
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

function OctagonXIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5.914 1.75 L10.086 1.75 C10.351 1.75 10.605 1.855 10.793 2.043 L13.957 5.207 C14.145 5.395 14.25 5.649 14.25 5.914 L14.25 10.086 C14.25 10.351 14.145 10.605 13.957 10.793 L10.793 13.957 C10.605 14.145 10.351 14.25 10.086 14.25 L5.914 14.25 C5.649 14.25 5.395 14.145 5.207 13.957 L2.043 10.793 C1.855 10.605 1.75 10.351 1.75 10.086 L1.75 5.914 C1.75 5.649 1.855 5.395 2.043 5.207 L5.207 2.043 C5.395 1.855 5.649 1.75 5.914 1.75 Z" />
      <line x1="5.75" y1="5.75" x2="10.25" y2="10.25" />
      <line x1="10.25" y1="5.75" x2="5.75" y2="10.25" />
    </Icon>
  )
}

function PaletteIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M8 2 A6 6 0 0 0 8 14 C8.83 14 9.25 13.4 9.25 12.75 C9.25 12.2 8.75 11.85 8.75 11.25 C8.75 10.55 9.3 10 10 10 H11.25 A2.75 2.75 0 0 0 14 7.25 C14 4.35 11.3 2 8 2 Z" />
      <circle cx="4.5" cy="9" r="0.55" fill="currentColor" stroke="none" />
      <circle cx="5.25" cy="6" r="0.55" fill="currentColor" stroke="none" />
      <circle cx="7.75" cy="4.5" r="0.55" fill="currentColor" stroke="none" />
      <circle cx="10.5" cy="5.5" r="0.55" fill="currentColor" stroke="none" />
    </Icon>
  )
}

function PanelLeftIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="2.75" width="11.5" height="10.5" rx="2" />
      <line x1="6" y1="2.75" x2="6" y2="13.25" />
    </Icon>
  )
}

function PencilIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M10.957 3.457 L12.543 5.043 C12.933 5.433 12.933 6.067 12.543 6.457 L5.793 13.207 C5.605 13.395 5.351 13.5 5.086 13.5 L2.5 13.5 L2.5 10.914 C2.5 10.649 2.605 10.395 2.793 10.207 L9.543 3.457 C9.933 3.067 10.567 3.067 10.957 3.457 Z" />
      <line x1="8.75" y1="4.25" x2="11.75" y2="7.25" />
    </Icon>
  )
}

function PlusIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <line x1="8" y1="2.75" x2="8" y2="13.25" />
      <line x1="2.75" y1="8" x2="13.25" y2="8" />
    </Icon>
  )
}

function RefreshCcwIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2.25 8 A5.75 5.75 0 1 0 8 2.25 C6.4 2.25 4.9 2.9 3.75 4 L2.25 5.5" />
      <path d="M2.25 2.25 L2.25 5.5 L5.5 5.5" />
    </Icon>
  )
}

function RefreshCwIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M13.75 8 A5.75 5.75 0 1 1 8 2.25 C9.6 2.25 11.1 2.9 12.25 4 L13.75 5.5" />
      <path d="M13.75 2.25 L13.75 5.5 L10.5 5.5" />
    </Icon>
  )
}

function RocketIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M13.125 2.875 C13.625 5.75 12.625 8 10.875 9.75 L9.125 11.5 L4.5 6.875 L6.25 5.125 C8 3.375 10.25 2.375 13.125 2.875 Z" />
      <path d="M6.125 5.25 L3.625 5.25 L2.25 6.75 L5.125 7.5 M10.75 9.875 L10.75 12.375 L9.25 13.75 L8.5 10.875" />
      <circle cx="9.5" cy="6.5" r="1.25" />
      <path d="M5.375 10.625 L4.5 11.5" />
    </Icon>
  )
}

function SaveIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4.25 2.25 L10.75 2.25 L13.75 5.25 L13.75 11.75 C13.75 12.855 12.855 13.75 11.75 13.75 L4.25 13.75 C3.145 13.75 2.25 12.855 2.25 11.75 L2.25 4.25 C2.25 3.145 3.145 2.25 4.25 2.25 Z" />
      <path d="M4.75 13.75 L4.75 10.3 C4.75 9.858 5.108 9.5 5.55 9.5 L10.45 9.5 C10.892 9.5 11.25 9.858 11.25 10.3 L11.25 13.75" />
      <path d="M5 2.25 L5 4.45 C5 4.892 5.358 5.25 5.8 5.25 L8.95 5.25 C9.392 5.25 9.75 4.892 9.75 4.45 L9.75 2.25" />
    </Icon>
  )
}

function SearchIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="7" cy="7" r="4.75" />
      <line x1="10.375" y1="10.375" x2="13.75" y2="13.75" />
    </Icon>
  )
}

function SlashIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <line x1="11" y1="2.25" x2="5" y2="13.75" />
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

function TagIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4.25 2.25 L7.172 2.25 C7.702 2.25 8.211 2.461 8.586 2.836 L12.336 6.586 C13.117 7.367 13.117 8.633 12.336 9.414 L9.414 12.336 C8.633 13.117 7.367 13.117 6.586 12.336 L2.836 8.586 C2.461 8.211 2.25 7.702 2.25 7.172 L2.25 4.25 C2.25 3.145 3.145 2.25 4.25 2.25 Z" />
      <circle cx="5.5" cy="5.5" r="0.55" fill="currentColor" stroke="none" />
    </Icon>
  )
}

function TerminalIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="1.75" y="2.75" width="12.5" height="10.5" rx="2" />
      <path d="M4.5 6 L6.5 8 L4.5 10" />
      <line x1="8" y1="10" x2="11" y2="10" />
    </Icon>
  )
}

// iconmcp has one trash can; both names use it.
const Trash2Icon = TrashIcon

function TrashIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3.5 4.25 L4.105 11.907 C4.187 12.948 5.055 13.75 6.098 13.75 L9.902 13.75 C10.945 13.75 11.813 12.948 11.895 11.907 L12.5 4.25" />
      <line x1="2.25" y1="4.25" x2="13.75" y2="4.25" />
      <path d="M6 4.25 L6 3.25 C6 2.698 6.448 2.25 7 2.25 L9 2.25 C9.552 2.25 10 2.698 10 3.25 L10 4.25" />
      <line x1="6.75" y1="7" x2="6.75" y2="11" />
      <line x1="9.25" y1="7" x2="9.25" y2="11" />
    </Icon>
  )
}

function TriangleAlertIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M9.311 4.36 L13.012 11.022 C13.567 12.021 12.844 13.25 11.701 13.25 L4.299 13.25 C3.156 13.25 2.433 12.021 2.988 11.022 L6.689 4.36 C7.26 3.332 8.74 3.332 9.311 4.36 Z" />
      <line x1="8" y1="6.25" x2="8" y2="8.75" />
      <circle cx="8" cy="10.9" r="0.55" fill="currentColor" stroke="none" />
    </Icon>
  )
}

function UnderlineIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4.25 2.25 V7 A3.75 3.75 0 0 0 11.75 7 V2.25" />
      <line x1="3.25" y1="13.75" x2="12.75" y2="13.75" />
    </Icon>
  )
}

function UserIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="8" cy="5" r="2.75" />
      <path d="M2.75 13.75 C3.3 11.15 5.4 9.5 8 9.5 C10.6 9.5 12.7 11.15 13.25 13.75" />
    </Icon>
  )
}

// The same drawing as CloseIcon, under the name shadcn pieces import.
const XIcon = CloseIcon

export type { IconComponent, IconProps }

export {
  AlignCenterIcon,
  AlignLeftIcon,
  AlignRightIcon,
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  ArrowUpRightIcon,
  BoldIcon,
  BookOpenIcon,
  BookmarkIcon,
  BoxIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  ChevronsUpDownIcon,
  CircleAlertIcon,
  CircleCheckIcon,
  CircleDashedIcon,
  CircleDotIcon,
  CircleIcon,
  CircleUserIcon,
  ClockIcon,
  CloseIcon,
  CopyIcon,
  EyeIcon,
  FileArchiveIcon,
  FileCodeIcon,
  FileIcon,
  FileSearchIcon,
  FileTextIcon,
  FileWarningIcon,
  GitBranchIcon,
  HomeIcon,
  InfoIcon,
  ItalicIcon,
  LayersIcon,
  LibraryIcon,
  Loader2Icon,
  MinusIcon,
  MoonIcon,
  MoreHorizontalIcon,
  OctagonXIcon,
  PaletteIcon,
  PanelLeftIcon,
  PencilIcon,
  PlusIcon,
  RefreshCcwIcon,
  RefreshCwIcon,
  RocketIcon,
  SaveIcon,
  SearchIcon,
  SlashIcon,
  SunIcon,
  TagIcon,
  TerminalIcon,
  Trash2Icon,
  TrashIcon,
  TriangleAlertIcon,
  UnderlineIcon,
  UserIcon,
  XIcon,
}
