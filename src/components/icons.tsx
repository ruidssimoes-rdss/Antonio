import type { JSX, SVGProps } from "react"

// Vendored from iconmcp. 16 grid, currentColor. The .icon class gives every
// child a non-scaling stroke (globals.css), so strokes draw at 1px at any size.
type IconProps = SVGProps<SVGSVGElement>

type IconComponent = (props: IconProps) => JSX.Element

function Icon({ children, className, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      className={className ? `icon ${className}` : "icon"}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  )
}

// ai-sparkle, filled: the outline with a fill added (iconmcp has no solid
// style). The New mark.
function AiSparkleFilledIcon(props: IconProps) {
  return (
    <Icon fill="currentColor" {...props}>
      <path d="M8 1.75 C8.625 5.813 10.188 7.375 14.25 8 C10.188 8.625 8.625 10.188 8 14.25 C7.375 10.188 5.813 8.625 1.75 8 C5.813 7.375 7.375 5.813 8 1.75 Z" />
    </Icon>
  )
}

function AccordionOpenIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <line x1="2.25" y1="2.75" x2="8.5" y2="2.75" />
      <path d="M11 3.375 L12.25 2.125 L13.5 3.375" />
      <rect x="2.25" y="6" width="11.5" height="7.75" rx="2" />
      <line x1="4.5" y1="9.875" x2="11.5" y2="9.875" />
    </Icon>
  )
}

function AlertDialogIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="2" width="11.5" height="12" rx="2" />
      <line x1="8" y1="4.25" x2="8" y2="6.25" />
      <circle cx="8" cy="8" r="0.825" fill="currentColor" stroke="none" />
      <line x1="2.25" y1="10.5" x2="13.75" y2="10.5" />
      <line x1="8" y1="10.5" x2="8" y2="14" />
    </Icon>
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

function BarChartIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="8.5" width="2" height="5" rx="0.6" />
      <rect x="7" y="2.5" width="2" height="11" rx="0.6" />
      <rect x="11.75" y="5.5" width="2" height="8" rx="0.6" />
    </Icon>
  )
}

function BellIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3.75 10.75 V6.5 A4.25 4.25 0 0 1 12.25 6.5 V10.75 L13.25 11.75 H2.75 Z" />
      <line x1="6.5" y1="13.75" x2="9.5" y2="13.75" />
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

function BreadcrumbIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2.75 4.75 L6.25 4.75 L8.5 8 L6.25 11.25 L2.75 11.25 C2.198 11.25 1.75 10.802 1.75 10.25 L1.75 5.75 C1.75 5.198 2.198 4.75 2.75 4.75 Z" />
      <path d="M8.75 4.75 L12 4.75 L14.25 8 L12 11.25 L8.75 11.25 L11 8 L8.75 4.75 Z" />
    </Icon>
  )
}

function ButtonGroupIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="1.75" y="4.25" width="12.5" height="7.5" rx="1" />
      <line x1="6" y1="4.25" x2="6" y2="11.75" />
      <line x1="10" y1="4.25" x2="10" y2="11.75" />
    </Icon>
  )
}

function ButtonIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="4.5" width="11.5" height="7" rx="2" />
      <line x1="5" y1="8" x2="11" y2="8" />
    </Icon>
  )
}

function CarouselIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="2.25" width="11.5" height="8.5" rx="2" />
      <circle cx="5" cy="13.25" r="0.825" fill="currentColor" stroke="none" />
      <circle cx="8" cy="13.25" r="0.825" fill="currentColor" stroke="none" />
      <circle cx="11" cy="13.25" r="0.825" fill="currentColor" stroke="none" />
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

function CheckboxCheckedIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3.25" y="3.25" width="9.5" height="9.5" rx="1" />
      <path d="M5.5 8.25 L7.25 10 L10.5 6.5" />
    </Icon>
  )
}

function CheckboxGroupIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2" y="2" width="5" height="5" rx="1" />
      <path d="M3.625 4.625 L4.375 5.375 L5.375 4" />
      <line x1="9" y1="4.5" x2="13.75" y2="4.5" />
      <rect x="2" y="9" width="5" height="5" rx="1" />
      <line x1="9" y1="11.5" x2="13.75" y2="11.5" />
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

function MenuIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2.75 3.75 L13.25 3.75" />
      <path d="M2.75 8 L13.25 8" />
      <path d="M2.75 12.25 L13.25 12.25" />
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

function CodeIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5.25 4 L1.75 8 L5.25 12" />
      <path d="M10.75 4 L14.25 8 L10.75 12" />
      <line x1="9.25" y1="2.75" x2="6.75" y2="13.25" />
    </Icon>
  )
}

function CodeSquareIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="2.25" width="11.5" height="11.5" rx="2" />
      <path d="M6.5 5.75 L4.75 8 L6.5 10.25" />
      <path d="M9.5 5.75 L11.25 8 L9.5 10.25" />
    </Icon>
  )
}

function CollapseLeftPanelIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="2.75" width="11.5" height="10.5" rx="2" />
      <line x1="6" y1="2.75" x2="6" y2="13.25" />
      <path d="M10.75 5.75 L8.5 8 L10.75 10.25" />
    </Icon>
  )
}

function ComboboxIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="1.75" y="1.75" width="12.5" height="5" rx="1" />
      <line x1="4.25" y1="4.25" x2="6.75" y2="4.25" />
      <path d="M9.75 3.625 L11 4.875 L12.25 3.625" />
      <rect x="1.75" y="8.75" width="12.5" height="5.5" rx="1" />
      <line x1="4.25" y1="11.5" x2="11.75" y2="11.5" />
    </Icon>
  )
}

function CommandIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M9.75 4.25 V11.75 A2 2 0 1 0 11.75 9.75 H4.25 A2 2 0 1 0 6.25 11.75 V4.25 A2 2 0 1 0 4.25 6.25 H11.75 A2 2 0 1 0 9.75 4.25" />
    </Icon>
  )
}

function CommandPaletteIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="2.25" width="11.5" height="11.5" rx="2" />
      <path d="M4.75 4.5 L5.75 5.5 L4.75 6.5" />
      <line x1="7.5" y1="5.5" x2="11.25" y2="5.5" />
      <line x1="2.25" y1="8.75" x2="13.75" y2="8.75" />
      <line x1="4.5" y1="11.25" x2="11.25" y2="11.25" />
    </Icon>
  )
}

function ContextMenuIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2.726 3.501 L3.812 6.35 C3.973 6.773 4.566 6.789 4.75 6.375 L5.156 5.461 C5.217 5.325 5.325 5.217 5.461 5.156 L6.375 4.75 C6.789 4.566 6.773 3.973 6.35 3.812 L3.501 2.726 C3.017 2.542 2.542 3.017 2.726 3.501 Z" />
      <rect x="6.5" y="6.5" width="7.25" height="7.25" rx="1" />
      <line x1="8.75" y1="9" x2="11.5" y2="9" />
      <line x1="8.75" y1="11.5" x2="11.5" y2="11.5" />
    </Icon>
  )
}

// ICONMCP: swap for the library icon when it ships
// Copied: one square inside capture corners (requested from iconmcp, not in
// the library yet). copy's front square, 7 across in the centre (its corner
// 2 scaled with it), inside focus's four corner brackets; 16 grid, 1px
// stroke, round caps. Copy Button's end frame.
function CopyCapturedIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="4.5" y="4.5" width="7" height="7" rx="1.647" />
      <path d="M2.25 5.5 L2.25 3.875 C2.25 2.978 2.978 2.25 3.875 2.25 L5.5 2.25" />
      <path d="M10.5 2.25 L12.125 2.25 C13.022 2.25 13.75 2.978 13.75 3.875 L13.75 5.5" />
      <path d="M13.75 10.5 L13.75 12.125 C13.75 13.022 13.022 13.75 12.125 13.75 L10.5 13.75" />
      <path d="M5.5 13.75 L3.875 13.75 C2.978 13.75 2.25 13.022 2.25 12.125 L2.25 10.5" />
    </Icon>
  )
}

function MessageReplyIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M13.75 7.25 L13.75 5 C13.75 3.895 12.855 3 11.75 3 L4.25 3 C3.145 3 2.25 3.895 2.25 5 L2.25 10.25 C2.25 10.802 2.698 11.25 3.25 11.25 L4.25 11.25 L4.25 13.75 L7.25 11.25 L8 11.25" />
      <path d="M14 14 V13.25 A2.25 2.25 0 0 0 11.75 11 H9.5" />
      <path d="M11.25 9.25 L9.5 11 L11.25 12.75" />
    </Icon>
  )
}

function SmilePlusIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M14 7.25 V8 A6 6 0 1 1 8.25 2" />
      <circle cx="6" cy="6.5" r="0.825" fill="currentColor" stroke="none" />
      <circle cx="10" cy="6.5" r="0.825" fill="currentColor" stroke="none" />
      <path d="M5.25 9.5 C6 10.75 7 11.25 8 11.25 C9 11.25 10 10.75 10.75 9.5" />
      <line x1="12.25" y1="2" x2="12.25" y2="5.5" />
      <line x1="10.5" y1="3.75" x2="14" y2="3.75" />
    </Icon>
  )
}

function ForwardIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2.5 12.5 V11 A4 4 0 0 1 6.5 7 H13.25" />
      <path d="M9.75 3.5 L13.25 7 L9.75 10.5" />
    </Icon>
  )
}

function MessagePinIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M13.75 6.75 L13.75 4.875 C13.75 3.839 12.911 3 11.875 3 L4.25 3 C3.145 3 2.25 3.895 2.25 5 L2.25 10.25 C2.25 10.802 2.698 11.25 3.25 11.25 L4.25 11.25 L4.25 13.75 L7.25 11.25 L7.75 11.25" />
      <path d="M9.75 9 H13.75 M10.75 9 V10.5 L9.25 12.25 H14.25 L12.75 10.5 V9 M11.75 12.25 V14.25" />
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

function CropRatioIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2" y="2.75" width="12" height="10.5" rx="2" />
      <path d="M4.5 8 L4.5 6.25 C4.5 5.698 4.948 5.25 5.5 5.25 L7.25 5.25" />
      <path d="M11.5 8 L11.5 9.75 C11.5 10.302 11.052 10.75 10.5 10.75 L8.75 10.75" />
    </Icon>
  )
}

function DateFieldIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M9.25 12.25 L3.75 12.25 C2.645 12.25 1.75 11.355 1.75 10.25 L1.75 5.75 C1.75 4.645 2.645 3.75 3.75 3.75 L12.5 3.75 C13.466 3.75 14.25 4.534 14.25 5.5 L14.25 7.25" />
      <line x1="4.25" y1="8" x2="8.25" y2="8" />
      <rect x="9.25" y="10" width="5" height="4" rx="0.8" />
      <line x1="10.75" y1="9" x2="10.75" y2="10" />
      <line x1="12.75" y1="9" x2="12.75" y2="10" />
    </Icon>
  )
}

function ZoomInIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="7" cy="7" r="4.75" />
      <line x1="10.375" y1="10.375" x2="13.75" y2="13.75" />
      <line x1="7" y1="5" x2="7" y2="9" />
      <line x1="5" y1="7" x2="9" y2="7" />
    </Icon>
  )
}

function ZoomOutIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="7" cy="7" r="4.75" />
      <line x1="10.375" y1="10.375" x2="13.75" y2="13.75" />
      <line x1="5" y1="7" x2="9" y2="7" />
    </Icon>
  )
}

function RotateCwIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12.75 9 A4.75 4.75 0 1 1 8.458 4.208" />
      <path d="M6.25 2 L8.5 4.25 L6.25 6.5" />
    </Icon>
  )
}

function MaximizeIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2.25 6 L2.25 3.25 C2.25 2.698 2.698 2.25 3.25 2.25 L6 2.25" />
      <path d="M10 2.25 L12.75 2.25 C13.302 2.25 13.75 2.698 13.75 3.25 L13.75 6" />
      <path d="M13.75 10 L13.75 12.75 C13.75 13.302 13.302 13.75 12.75 13.75 L10 13.75" />
      <path d="M6 13.75 L3.25 13.75 C2.698 13.75 2.25 13.302 2.25 12.75 L2.25 10" />
    </Icon>
  )
}

function HalftoneIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="3.375" cy="3" r="0.875" fill="currentColor" stroke="none" />
      <circle cx="3.375" cy="7" r="1.25" fill="currentColor" stroke="none" />
      <circle cx="3.375" cy="12" r="1.75" />
      <circle cx="8" cy="3" r="0.875" fill="currentColor" stroke="none" />
      <circle cx="8" cy="7" r="1.25" fill="currentColor" stroke="none" />
      <circle cx="7.5" cy="12" r="1.75" />
      <circle cx="12.625" cy="3" r="0.875" fill="currentColor" stroke="none" />
      <circle cx="12.625" cy="7" r="1.25" fill="currentColor" stroke="none" />
      <circle cx="12.625" cy="12" r="1.75" />
    </Icon>
  )
}

function CalendarRangeIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="3.25" width="11.5" height="10.5" rx="2" />
      <line x1="5.5" y1="1.75" x2="5.5" y2="4.5" />
      <line x1="10.5" y1="1.75" x2="10.5" y2="4.5" />
      <line x1="2.25" y1="7" x2="13.75" y2="7" />
      <line x1="4.75" y1="9.25" x2="7.75" y2="9.25" />
      <line x1="8.25" y1="11.5" x2="11.25" y2="11.5" />
    </Icon>
  )
}

function DatePickerIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="2.75" width="11.5" height="10.5" rx="2" />
      <line x1="2.25" y1="5.5" x2="13.75" y2="5.5" />
      <circle cx="4.75" cy="8.25" r="0.825" fill="currentColor" stroke="none" />
      <circle cx="4.75" cy="11" r="0.825" fill="currentColor" stroke="none" />
      <rect x="8.5" y="8" width="2.75" height="2.75" rx="0.8" />
    </Icon>
  )
}

function DiffIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="2.25" width="11.5" height="11.5" rx="2" />
      <line x1="8" y1="4.5" x2="8" y2="8" />
      <line x1="6.25" y1="6.25" x2="9.75" y2="6.25" />
      <line x1="6.25" y1="11" x2="9.75" y2="11" />
    </Icon>
  )
}

function DividerOrnamentIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <line x1="1.75" y1="8" x2="5.081" y2="8" />
      <path d="M8.566 5.316 L10.684 7.434 C10.997 7.747 10.997 8.253 10.684 8.566 L8.566 10.684 C8.253 10.997 7.747 10.997 7.434 10.684 L5.316 8.566 C5.003 8.253 5.003 7.747 5.316 7.434 L7.434 5.316 C7.747 5.003 8.253 5.003 8.566 5.316 Z" />
      <circle cx="8" cy="8" r="0.825" fill="currentColor" stroke="none" />
      <line x1="10.919" y1="8" x2="14.25" y2="8" />
    </Icon>
  )
}

function DownloadIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <line x1="8" y1="2.25" x2="8" y2="9.25" />
      <path d="M4.75 6 L8 9.25 L11.25 6" />
      <path d="M2.5 10.5 L2.5 12 C2.5 12.828 3.172 13.5 4 13.5 L12 13.5 C12.828 13.5 13.5 12.828 13.5 12 L13.5 10.5" />
    </Icon>
  )
}

function DrawerIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="2.75" width="11.5" height="10.5" rx="2" />
      <line x1="2.25" y1="7.25" x2="13.75" y2="7.25" />
      <line x1="6.75" y1="9.75" x2="9.25" y2="9.75" />
    </Icon>
  )
}

function DropdownIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="1.75" width="11.5" height="6.5" rx="2" />
      <path d="M8.25 4.25 L9.75 5.75 L11.25 4.25" />
      <line x1="2.75" y1="11" x2="13.25" y2="11" />
      <line x1="2.75" y1="13.75" x2="10.25" y2="13.75" />
    </Icon>
  )
}

function EaseOutIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2.75 13.25 C4.25 6.5 7.75 2.75 13.25 2.75" />
      <circle cx="2.75" cy="13.25" r="1.25" />
      <circle cx="13.25" cy="2.75" r="1.25" />
    </Icon>
  )
}

function ErrorStateIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="2.75" width="11.5" height="10.5" rx="2" />
      <circle cx="5.75" cy="6.75" r="0.825" fill="currentColor" stroke="none" />
      <circle cx="10.25" cy="6.75" r="0.825" fill="currentColor" stroke="none" />
      <path d="M5.25 11 A3.5 3.5 0 0 1 10.75 11" />
    </Icon>
  )
}

function ExternalLinkIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M7 2.75 L4.75 2.75 C3.645 2.75 2.75 3.645 2.75 4.75 L2.75 11.25 C2.75 12.355 3.645 13.25 4.75 13.25 L11.25 13.25 C12.355 13.25 13.25 12.355 13.25 11.25 L13.25 9" />
      <line x1="7.5" y1="8.5" x2="13.25" y2="2.75" />
      <path d="M9.25 2.75 L13.25 2.75 L13.25 6.75" />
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

function EyeOffIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M6.908 3.853 C7.266 3.784 7.63 3.75 8 3.75 C10.4 3.75 12.6 5.2 14 8 C13.676 8.648 13.309 9.224 12.906 9.727 M9.092 12.147 C8.734 12.216 8.37 12.25 8 12.25 C5.6 12.25 3.4 10.8 2 8 C2.324 7.352 2.691 6.776 3.094 6.273" />
      <path d="M7.336 10.15 A2.25 2.25 0 0 1 5.85 8.664 M8.664 5.85 A2.25 2.25 0 0 1 10.15 7.336" />
      <line x1="2.75" y1="2.75" x2="13.25" y2="13.25" />
    </Icon>
  )
}

function FeedLayoutIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="2.25" width="11.5" height="5.5" rx="1" />
      <circle cx="4.75" cy="5" r="0.825" fill="currentColor" stroke="none" />
      <line x1="7" y1="5" x2="11.25" y2="5" />
      <rect x="2.25" y="10.5" width="11.5" height="3.25" rx="1" />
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

function FileUpIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M6.5 14 L4.875 14 C3.978 14 3.25 13.272 3.25 12.375 L3.25 4 C3.25 2.895 4.145 2 5.25 2 L9 2 L12.75 5.75 L12.75 7" />
      <path d="M9 2 L9 4.75 C9 5.302 9.448 5.75 10 5.75 L12.75 5.75" />
      <line x1="11.75" y1="14" x2="11.75" y2="10.25" />
      <path d="M10 12 L11.75 10.25 L13.5 12" />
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

function FilterLinesIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <line x1="2.75" y1="3.75" x2="13.25" y2="3.75" />
      <line x1="2.75" y1="7.75" x2="13.25" y2="7.75" />
      <line x1="2.75" y1="11.75" x2="8.25" y2="11.75" />
    </Icon>
  )
}

function FloatingToolbarIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2.371 11.187 C2.293 10.973 2.25 10.741 2.25 10.5 L2.25 4.75 C2.25 3.645 3.145 2.75 4.25 2.75 L11.75 2.75 C12.855 2.75 13.75 3.645 13.75 4.75 L13.75 10.5 C13.75 10.741 13.707 10.973 13.629 11.187" />
      <rect x="4.25" y="10.25" width="7.5" height="4" rx="2" />
      <circle cx="6" cy="12.125" r="0.825" fill="currentColor" stroke="none" />
      <circle cx="8" cy="12.25" r="0.825" fill="currentColor" stroke="none" />
      <circle cx="10" cy="12.375" r="0.825" fill="currentColor" stroke="none" />
    </Icon>
  )
}

function FolderIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4.25 3.25 L5.33 3.25 C5.914 3.25 6.469 3.505 6.849 3.948 L7.151 4.302 C7.531 4.745 8.086 5 8.67 5 L11.75 5 C12.855 5 13.75 5.895 13.75 7 L13.75 10.75 C13.75 11.855 12.855 12.75 11.75 12.75 L4.25 12.75 C3.145 12.75 2.25 11.855 2.25 10.75 L2.25 5.25 C2.25 4.145 3.145 3.25 4.25 3.25 Z" />
    </Icon>
  )
}

function FolderOpenIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M1.609 13.188 L2.129 5.121 C2.197 4.069 3.071 3.25 4.125 3.25 L5.33 3.25 C5.914 3.25 6.469 3.505 6.849 3.948 L7.151 4.302 C7.531 4.745 8.086 5 8.67 5 L11.25 5 C11.802 5 12.25 5.448 12.25 6 L12.25 7" />
      <path d="M5.183 7 L12.785 7 C13.489 7 13.973 7.709 13.716 8.364 L12.249 12.114 C12.099 12.498 11.729 12.75 11.317 12.75 L3.715 12.75 C3.011 12.75 2.527 12.041 2.784 11.386 L4.251 7.636 C4.401 7.252 4.771 7 5.183 7 Z" />
    </Icon>
  )
}

function FormFieldsIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3.25" y="2" width="9.5" height="12" rx="1.6" />
      <rect x="5.25" y="4.75" width="5.5" height="2.5" rx="0.8" />
      <rect x="5.25" y="9.25" width="2.75" height="2.75" rx="0.8" />
    </Icon>
  )
}

function GaugeIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2.8 11.75 A6 6 0 1 1 13.2 11.75" />
      <line x1="8" y1="8.75" x2="10.5" y2="6.25" />
      <circle cx="8" cy="8.75" r="0.825" fill="currentColor" stroke="none" />
    </Icon>
  )
}

function GenieLampIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3.5 9.75 C3.5 8 5.5 7.25 8 7.25 C9.75 7.25 10.75 7.75 11.5 8.5 L14.25 6.75 C13.5 8.75 12.5 10.25 11 11 C10 11.5 9 11.75 8 11.75 C5.5 11.75 3.5 11.25 3.5 9.75 Z" />
      <path d="M5.75 7.5 A2.25 2 0 0 1 10.291 7.673" />
      <circle cx="8" cy="4.75" r="0.825" fill="currentColor" stroke="none" />
      <path d="M3.6 9 C1.75 8.5 2 11.25 4.25 11" />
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

function GridViewIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="2.25" width="4.25" height="4.25" rx="1" />
      <rect x="9.5" y="2.25" width="4.25" height="4.25" rx="1" />
      <rect x="2.25" y="9.5" width="4.25" height="4.25" rx="1" />
      <rect x="9.5" y="9.5" width="4.25" height="4.25" rx="1" />
    </Icon>
  )
}

function HeadingIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <line x1="4" y1="2.75" x2="4" y2="13.25" />
      <line x1="12" y1="2.75" x2="12" y2="13.25" />
      <line x1="4" y1="8" x2="12" y2="8" />
    </Icon>
  )
}

function HighlighterIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M10.707 2.457 L13.293 5.043 C13.683 5.433 13.683 6.067 13.293 6.457 L9.957 9.793 C9.567 10.183 8.933 10.183 8.543 9.793 L5.957 7.207 C5.567 6.817 5.567 6.183 5.957 5.793 L9.293 2.457 C9.683 2.067 10.317 2.067 10.707 2.457 Z" />
      <path d="M6.25 7.5 L4.758 9.844 C4.607 10.081 4.641 10.391 4.84 10.59 L5.16 10.91 C5.359 11.109 5.669 11.143 5.906 10.992 L8.25 9.5" />
      <line x1="2.25" y1="13.75" x2="7.75" y2="13.75" />
    </Icon>
  )
}

function HistoryIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2.25 8 A5.75 5.75 0 1 0 8 2.25 C6.4 2.25 4.9 2.9 3.75 4 L2.25 5.5" />
      <path d="M2.25 2.25 L2.25 5.5 L5.5 5.5" />
      <path d="M8 5.25 L8 8 L10 9.25" />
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

function HorizontalRuleIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <line x1="2.25" y1="3.25" x2="11.25" y2="3.25" />
      <rect x="1.75" y="7.375" width="12.5" height="1.25" rx="0.6" />
      <line x1="2.25" y1="12.75" x2="9" y2="12.75" />
    </Icon>
  )
}

function ImageZoomIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="6.75" cy="6.75" r="4.75" />
      <path d="M4.25 8.75 L6 7 L8.25 9.25" />
      <circle cx="8.25" cy="5" r="0.825" fill="currentColor" stroke="none" />
      <line x1="10.125" y1="10.125" x2="14" y2="14" />
    </Icon>
  )
}

function InboxIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2.31 8.334 L4.011 3.658 C4.154 3.263 4.53 3 4.95 3 L11.05 3 C11.47 3 11.846 3.263 11.989 3.658 L13.69 8.334 C13.73 8.444 13.75 8.56 13.75 8.676 L13.75 12 C13.75 12.552 13.302 13 12.75 13 L3.25 13 C2.698 13 2.25 12.552 2.25 12 L2.25 8.676 C2.25 8.56 2.27 8.444 2.31 8.334 Z" />
      <path d="M2.25 8.5 L5.152 8.5 C5.367 8.5 5.566 8.615 5.673 8.802 L6.327 9.948 C6.434 10.135 6.633 10.25 6.848 10.25 L9.152 10.25 C9.367 10.25 9.566 10.135 9.673 9.948 L10.327 8.802 C10.434 8.615 10.633 8.5 10.848 8.5 L13.75 8.5" />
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

function KeyValueIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="3.75" cy="4.75" r="1.75" />
      <line x1="5.5" y1="4.75" x2="7" y2="4.75" />
      <rect x="8.5" y="3" width="5.5" height="3.5" rx="1" />
      <circle cx="3.75" cy="11.25" r="1.75" />
      <line x1="5.5" y1="11.25" x2="7" y2="11.25" />
      <rect x="8.5" y="9.5" width="5.5" height="3.5" rx="1" />
    </Icon>
  )
}

// keyframe: the Animated Icon piece.
function KeyframeIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M8.566 4.316 L11.684 7.434 C11.997 7.747 11.997 8.253 11.684 8.566 L8.566 11.684 C8.253 11.997 7.747 11.997 7.434 11.684 L4.316 8.566 C4.003 8.253 4.003 7.747 4.316 7.434 L7.434 4.316 C7.747 4.003 8.253 4.003 8.566 4.316 Z" />
      <line x1="1.75" y1="8" x2="4.081" y2="8" />
      <line x1="11.919" y1="8" x2="14.25" y2="8" />
    </Icon>
  )
}

function KpiCardIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2" y="3" width="12" height="10" rx="2" />
      <line x1="4.25" y1="5.75" x2="7.75" y2="5.75" />
      <line x1="4.25" y1="10" x2="8" y2="10" />
      <path d="M11.589 8.793 L12.118 9.638 C12.284 9.904 12.092 10.25 11.778 10.25 L10.722 10.25 C10.408 10.25 10.216 9.904 10.382 9.638 L10.911 8.793 C11.067 8.542 11.433 8.542 11.589 8.793 Z" />
    </Icon>
  )
}

function LabelPillIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M6 3.75 H10 A4.25 4.25 0 0 1 10 12.25 H6 A4.25 4.25 0 0 1 6 3.75 Z" />
      <circle cx="6.05" cy="8" r="0.825" fill="currentColor" stroke="none" />
      <line x1="8.195" y1="8" x2="10.535" y2="8" />
    </Icon>
  )
}

function PrismLightIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M7.983 4.169 L11.258 11.628 C11.49 12.157 11.102 12.75 10.525 12.75 L3.975 12.75 C3.398 12.75 3.01 12.157 3.242 11.628 L6.517 4.169 C6.798 3.531 7.702 3.531 7.983 4.169 Z" />
      <line x1="1.75" y1="10" x2="4.578" y2="8.586" />
      <line x1="9.75" y1="8.25" x2="14.25" y2="5.75" />
      <line x1="9.75" y1="8.25" x2="14.25" y2="8.5" />
      <line x1="9.75" y1="8.25" x2="14.25" y2="11.25" />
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

function LayoutBentoIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="2.25" width="4.75" height="5.75" rx="1" />
      <rect x="9.75" y="2.25" width="4" height="3.25" rx="1" />
      <rect x="9.75" y="8.25" width="4" height="5.5" rx="1" />
      <rect x="2.25" y="10.75" width="4.75" height="3" rx="1" />
    </Icon>
  )
}

function LayoutCardsIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="2.75" width="4.5" height="10.5" rx="1" />
      <line x1="2.25" y1="7.5" x2="6.75" y2="7.5" />
      <rect x="9.25" y="2.75" width="4.5" height="10.5" rx="1" />
      <line x1="9.25" y1="7.5" x2="13.75" y2="7.5" />
    </Icon>
  )
}

function LayoutDashboardIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="2.75" width="11.5" height="10.5" rx="2" />
      <line x1="7" y1="2.75" x2="7" y2="13.25" />
      <line x1="2.25" y1="9.5" x2="7" y2="9.5" />
      <line x1="7" y1="6.5" x2="13.75" y2="6.5" />
    </Icon>
  )
}

function LayoutHeaderIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="2.25" width="11.5" height="4" rx="1" />
      <path d="M2.25 8.5 L2.25 11.75 C2.25 12.855 3.145 13.75 4.25 13.75 L11.75 13.75 C12.855 13.75 13.75 12.855 13.75 11.75 L13.75 8.5" />
    </Icon>
  )
}

function LayoutListIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="2.25" width="3.75" height="3.75" rx="0.8" />
      <line x1="8.5" y1="4.125" x2="13.75" y2="4.125" />
      <rect x="2.25" y="10" width="3.75" height="3.75" rx="0.8" />
      <line x1="8.5" y1="11.875" x2="13.75" y2="11.875" />
    </Icon>
  )
}

function LayoutSplitIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="2.75" width="11.5" height="10.5" rx="2" />
      <line x1="8" y1="2.75" x2="8" y2="13.25" />
      <path d="M5.75 6.5 L4.25 8 L5.75 9.5" />
      <path d="M10.25 6.5 L11.75 8 L10.25 9.5" />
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

function LinkIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform="rotate(-45 8 8)">
        <path d="M7 5.75 H4.75 A2.25 2.25 0 0 0 4.75 10.25 H7" />
        <path d="M9 5.75 H11.25 A2.25 2.25 0 0 1 11.25 10.25 H9" />
        <line x1="5.75" y1="8" x2="10.25" y2="8" />
      </g>
    </Icon>
  )
}

function ListDetailIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="2.75" width="11.5" height="10.5" rx="2" />
      <line x1="6.25" y1="2.75" x2="6.25" y2="13.25" />
      <line x1="3.75" y1="5.5" x2="4.5" y2="5.5" />
      <line x1="3.75" y1="8" x2="4.5" y2="8" />
      <line x1="3.75" y1="10.5" x2="4.5" y2="10.5" />
      <line x1="8.75" y1="5.5" x2="12" y2="5.5" />
      <line x1="8.75" y1="8.5" x2="12" y2="8.5" />
    </Icon>
  )
}

function ListSearchIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="2.75" cy="2.75" r="0.825" fill="currentColor" stroke="none" />
      <circle cx="2.75" cy="6.25" r="0.825" fill="currentColor" stroke="none" />
      <circle cx="2.75" cy="9.75" r="0.825" fill="currentColor" stroke="none" />
      <line x1="6" y1="2.75" x2="13.25" y2="2.75" />
      <line x1="6" y1="6.25" x2="13.25" y2="6.25" />
      <line x1="6" y1="9.75" x2="7.25" y2="9.75" />
      <path d="M9.25 11.25 A2 2 0 1 1 13.25 11.25 A2 2 0 1 1 9.25 11.25 Z M12.75 12.75 L14.25 14.25" />
    </Icon>
  )
}

function ListViewIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <line x1="2.75" y1="3.75" x2="13.25" y2="3.75" />
      <line x1="2.75" y1="8" x2="13.25" y2="8" />
      <line x1="2.75" y1="12.25" x2="13.25" y2="12.25" />
    </Icon>
  )
}

function LoaderCircleIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M14 8 A6 6 0 1 1 8 2" />
    </Icon>
  )
}

function LoaderIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <line x1="8" y1="4.75" x2="8" y2="2" />
      <line x1="10.298" y1="5.702" x2="12.243" y2="3.757" />
      <line x1="11.25" y1="8" x2="14" y2="8" />
      <line x1="10.298" y1="10.298" x2="12.243" y2="12.243" />
      <line x1="8" y1="11.25" x2="8" y2="14" />
      <line x1="5.702" y1="10.298" x2="3.757" y2="12.243" />
      <line x1="4.75" y1="8" x2="2" y2="8" />
      <line x1="5.702" y1="5.702" x2="3.757" y2="3.757" />
    </Icon>
  )
}

function MagnetIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2.5 2 H6 V8 A2 2 0 0 0 10 8 V2 H13.5 V8 A5.5 5.5 0 0 1 2.5 8 Z" />
    </Icon>
  )
}

function MegaphoneIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3.75 6 L6 6 L11.553 3.224 C12.218 2.891 13 3.375 13 4.118 L13 11.882 C13 12.625 12.218 13.109 11.553 12.776 L6 10 L3.75 10 C3.198 10 2.75 9.552 2.75 9 L2.75 7 C2.75 6.448 3.198 6 3.75 6 Z" />
      <path d="M4.75 10 L5.381 12.947 C5.451 13.269 5.736 13.5 6.066 13.5 L6.8 13.5 C7.187 13.5 7.5 13.187 7.5 12.8 L7.5 10.75" />
    </Icon>
  )
}

function MenuSquareIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="2.25" width="11.5" height="11.5" rx="2" />
      <line x1="5.25" y1="5.25" x2="10.75" y2="5.25" />
      <line x1="5.25" y1="8" x2="10.75" y2="8" />
      <line x1="5.25" y1="10.75" x2="10.75" y2="10.75" />
    </Icon>
  )
}

function MessageIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4.25 3 L11.75 3 C12.855 3 13.75 3.895 13.75 5 L13.75 9.25 C13.75 10.355 12.855 11.25 11.75 11.25 L7.25 11.25 L4.25 13.75 L4.25 11.25 L3.25 11.25 C2.698 11.25 2.25 10.802 2.25 10.25 L2.25 5 C2.25 3.895 3.145 3 4.25 3 Z" />
    </Icon>
  )
}

function MessageQuestionIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4.25 3 L11.75 3 C12.855 3 13.75 3.895 13.75 5 L13.75 9.25 C13.75 10.355 12.855 11.25 11.75 11.25 L7.25 11.25 L4.25 13.75 L4.25 11.25 L3.25 11.25 C2.698 11.25 2.25 10.802 2.25 10.25 L2.25 5 C2.25 3.895 3.145 3 4.25 3 Z" />
      <path d="M6.75 6 A1.25 1.25 0 1 1 8.5 7.15 C8.15 7.35 8 7.6 8 7.75" />
      <circle cx="8" cy="9.5" r="0.825" fill="currentColor" stroke="none" />
    </Icon>
  )
}

function MessagesIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 2 L8 2 C9.105 2 10 2.895 10 4 L10 6.25 C10 7.355 9.105 8.25 8 8.25 L5 8.25 L2 10.75 L2 4 C2 2.895 2.895 2 4 2 Z" />
      <path d="M12 5.25 L12.875 5.25 C13.358 5.25 13.75 5.642 13.75 6.125 L13.75 10.75 C13.75 11.302 13.302 11.75 12.75 11.75 L11.75 11.75 L11.75 14 L9 11.75 L7 11.75 C6.724 11.75 6.5 11.526 6.5 11.25 L6.5 10.75" />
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

function ModalIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="2.75" width="11.5" height="10.5" rx="2" />
      <rect x="4.75" y="5.5" width="6.5" height="5" rx="1" />
    </Icon>
  )
}

function MonitorIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="1.75" y="2.5" width="12.5" height="8.5" rx="2" />
      <line x1="8" y1="11" x2="8" y2="13.5" />
      <line x1="5.25" y1="13.5" x2="10.75" y2="13.5" />
    </Icon>
  )
}

function MonitorWideIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="1.75" y="3.75" width="12.5" height="5.75" rx="1.5" />
      <line x1="8" y1="9.5" x2="8" y2="12.25" />
      <line x1="4.25" y1="12.25" x2="11.75" y2="12.25" />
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

function MotionPathIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4.104 10.604 L5.396 11.896 C5.592 12.092 5.592 12.408 5.396 12.604 L4.104 13.896 C3.908 14.092 3.592 14.092 3.396 13.896 L2.104 12.604 C1.908 12.408 1.908 12.092 2.104 11.896 L3.396 10.604 C3.592 10.408 3.908 10.408 4.104 10.604 Z" />
      <circle cx="7.193" cy="11.701" r="0.825" fill="currentColor" stroke="none" />
      <circle cx="7.88" cy="9.913" r="0.825" fill="currentColor" stroke="none" />
      <circle cx="8" cy="8" r="0.825" fill="currentColor" stroke="none" />
      <circle cx="8.12" cy="6.087" r="0.825" fill="currentColor" stroke="none" />
      <circle cx="8.807" cy="4.299" r="0.825" fill="currentColor" stroke="none" />
      <circle cx="12.25" cy="3.75" r="1.75" />
    </Icon>
  )
}

// ICONMCP: swap for the library icon when it ships
// Motion: a ring with a centre dot inside an outer ring of eight short
// dashes (requested from iconmcp, not in the library yet). Drawn on its 16
// grid with its 1px stroke and round caps, from radio-button's ring and dot
// and circle-dotted's outer ring (r 5.75), as eight arcs of 22.5 degrees.
function MotionRingIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M6.878 2.36 A5.75 5.75 0 0 1 9.122 2.36" />
      <path d="M11.195 3.219 A5.75 5.75 0 0 1 12.781 4.805" />
      <path d="M13.64 6.878 A5.75 5.75 0 0 1 13.64 9.122" />
      <path d="M12.781 11.195 A5.75 5.75 0 0 1 11.195 12.781" />
      <path d="M9.122 13.64 A5.75 5.75 0 0 1 6.878 13.64" />
      <path d="M4.805 12.781 A5.75 5.75 0 0 1 3.219 11.195" />
      <path d="M2.36 9.122 A5.75 5.75 0 0 1 2.36 6.878" />
      <path d="M3.219 4.805 A5.75 5.75 0 0 1 4.805 3.219" />
      <circle cx="8" cy="8" r="3" />
      <circle cx="8" cy="8" r="1" fill="currentColor" stroke="none" />
    </Icon>
  )
}

function MouseScrollIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="6.25" y="1.75" width="7.5" height="12.5" rx="3.75" />
      <line x1="10" y1="4.25" x2="10" y2="6.5" />
      <line x1="3" y1="3" x2="3" y2="13" />
      <path d="M1.939 4.061 L3 3 L4.061 4.061" />
      <path d="M4.061 11.939 L3 13 L1.939 11.939" />
    </Icon>
  )
}

function ScrollDepthIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="2" width="11.5" height="12" rx="2" />
      <line x1="6.75" y1="4.5" x2="6.75" y2="11.25" />
      <path d="M4.75 9.25 L6.75 11.25 L8.75 9.25" />
      <line x1="11" y1="4.5" x2="11" y2="7.5" />
    </Icon>
  )
}

function NumberFieldIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="1.75" y="3.75" width="12.5" height="8.5" rx="2" />
      <line x1="4.25" y1="8" x2="7.25" y2="8" />
      <path d="M10.25 6.75 L11.25 5.75 L12.25 6.75" />
      <path d="M10.25 9.25 L11.25 10.25 L12.25 9.25" />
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

function OtpIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="3.75" cy="6.25" r="0.825" fill="currentColor" stroke="none" />
      <circle cx="8" cy="6.25" r="0.825" fill="currentColor" stroke="none" />
      <circle cx="12.25" cy="6.25" r="0.825" fill="currentColor" stroke="none" />
      <line x1="2.75" y1="10.25" x2="4.75" y2="10.25" />
      <line x1="7" y1="10.25" x2="9" y2="10.25" />
      <line x1="11.25" y1="10.25" x2="13.25" y2="10.25" />
    </Icon>
  )
}

function OverlayLayoutIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="2.75" width="11.5" height="10.5" rx="2" />
      <rect x="4.5" y="5" width="4" height="3.5" rx="1" />
      <path d="M11.25 7 L11.25 10 C11.25 10.552 10.802 11 10.25 11 L7 11" />
    </Icon>
  )
}

function PageDotsIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="2.75" cy="8" r="0.825" fill="currentColor" stroke="none" />
      <rect x="5.25" y="6.75" width="5.5" height="2.5" rx="1.25" />
      <circle cx="13.25" cy="8" r="0.825" fill="currentColor" stroke="none" />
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

function PanelTopIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="2.75" width="11.5" height="10.5" rx="2" />
      <line x1="2.25" y1="6" x2="13.75" y2="6" />
    </Icon>
  )
}

function PaperclipIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform="rotate(45 8 8)">
        <path d="M5.5 4.75 V11.25 A2.5 2.5 0 0 0 10.5 11.25 V3.5 A1.25 1.25 0 0 0 8 3.5 V9.75" />
      </g>
    </Icon>
  )
}

function PasswordFieldIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="1.75" y="3.75" width="12.5" height="8.5" rx="2" />
      <circle cx="4.5" cy="8" r="0.825" fill="currentColor" stroke="none" />
      <circle cx="6.75" cy="8" r="0.825" fill="currentColor" stroke="none" />
      <circle cx="9" cy="8" r="0.825" fill="currentColor" stroke="none" />
      <line x1="11.5" y1="6.25" x2="11.5" y2="9.75" />
    </Icon>
  )
}

function PauseCircleIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="8" cy="8" r="6" />
      <line x1="6.5" y1="5.5" x2="6.5" y2="10.5" />
      <line x1="9.5" y1="5.5" x2="9.5" y2="10.5" />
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

function PopoverIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3.625 5.25 L5 5.25 L6.75 3 L8.5 5.25 L11.75 5.25 C12.855 5.25 13.75 6.145 13.75 7.25 L13.75 11.25 C13.75 12.355 12.855 13.25 11.75 13.25 L4.25 13.25 C3.145 13.25 2.25 12.355 2.25 11.25 L2.25 6.625 C2.25 5.866 2.866 5.25 3.625 5.25 Z" />
      <line x1="5" y1="8.25" x2="11" y2="8.25" />
      <line x1="5" y1="10.75" x2="9" y2="10.75" />
    </Icon>
  )
}

function PromptIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="1.75" y="3.75" width="12.5" height="8.5" rx="2" />
      <path d="M6 5.5 C6.25 7.125 6.875 7.75 8.5 8 C6.875 8.25 6.25 8.875 6 10.5 C5.75 8.875 5.125 8.25 3.5 8 C5.125 7.75 5.75 7.125 6 5.5 Z" />
      <line x1="10.5" y1="5.5" x2="10.5" y2="10.5" />
    </Icon>
  )
}

function PushTransitionIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 3.25 L1.75 3.25 L1.75 12.75 L4 12.75" />
      <rect x="6.5" y="3.25" width="7.75" height="9.5" rx="2" />
      <line x1="11.75" y1="8" x2="8.75" y2="8" />
      <path d="M10.25 6.5 L8.75 8 L10.25 9.5" />
    </Icon>
  )
}

function QuotaBarIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <line x1="2.25" y1="3.25" x2="7.75" y2="3.25" />
      <line x1="11" y1="3.25" x2="13.75" y2="3.25" />
      <rect x="2" y="6.75" width="12" height="6" rx="2" />
      <rect x="4.75" y="9.5" width="4.5" height="0.5" rx="0.25" />
    </Icon>
  )
}

function RadioGroupIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="4.5" cy="4.5" r="2.25" />
      <circle cx="4.5" cy="4.5" r="0.825" fill="currentColor" stroke="none" />
      <line x1="9" y1="4.5" x2="13.75" y2="4.5" />
      <circle cx="4.5" cy="11.5" r="2.25" />
      <line x1="9" y1="11.5" x2="13.75" y2="11.5" />
    </Icon>
  )
}

function RangeSliderIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <line x1="2" y1="8" x2="3.75" y2="8" />
      <rect x="3.75" y="4.75" width="2.5" height="6.5" rx="1.2" />
      <line x1="6.25" y1="8" x2="9.75" y2="8" />
      <rect x="9.75" y="4.75" width="2.5" height="6.5" rx="1.2" />
      <line x1="12.25" y1="8" x2="14" y2="8" />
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

function RequiredFieldIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <line x1="2.25" y1="3.5" x2="6.75" y2="3.5" />
      <line x1="10.75" y1="1.75" x2="10.75" y2="5.25" />
      <line x1="9.23" y1="2.62" x2="12.27" y2="4.38" />
      <line x1="9.23" y1="4.38" x2="12.27" y2="2.62" />
      <rect x="1.75" y="7.75" width="12.5" height="6" rx="2" />
      <line x1="4.25" y1="9.5" x2="4.25" y2="12" />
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

function RulerIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform="rotate(-45 8 8)">
        <rect x="2.25" y="5.25" width="11.5" height="5.5" rx="2" />
        <line x1="5" y1="5.25" x2="5" y2="7.5" />
        <line x1="8" y1="5.25" x2="8" y2="8.5" />
        <line x1="11" y1="5.25" x2="11" y2="7.5" />
      </g>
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

function SearchCircleIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="8" cy="8" r="6" />
      <circle cx="7" cy="7" r="2.25" />
      <line x1="8.625" y1="8.625" x2="10.75" y2="10.75" />
    </Icon>
  )
}

function SearchFieldIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="1.75" y="3.75" width="12.5" height="8.5" rx="2" />
      <circle cx="5.5" cy="7.5" r="1.75" />
      <line x1="6.75" y1="8.75" x2="7.75" y2="9.75" />
      <line x1="10" y1="8" x2="12" y2="8" />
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

function SegmentedControlIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="1.75" y="3.75" width="12.5" height="8.5" rx="2" />
      <rect x="4" y="6.25" width="4.25" height="3.5" rx="1" />
      <circle cx="11" cy="8" r="0.825" fill="currentColor" stroke="none" />
    </Icon>
  )
}

function SelectAllIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2.25 4.5 L2.25 3.25 C2.25 2.698 2.698 2.25 3.25 2.25 L4.5 2.25" />
      <line x1="6.75" y1="2.25" x2="9.25" y2="2.25" />
      <path d="M11.5 2.25 L12.75 2.25 C13.302 2.25 13.75 2.698 13.75 3.25 L13.75 4.5" />
      <line x1="13.75" y1="6.75" x2="13.75" y2="9.25" />
      <path d="M13.75 11.5 L13.75 12.75 C13.75 13.302 13.302 13.75 12.75 13.75 L11.5 13.75" />
      <line x1="9.25" y1="13.75" x2="6.75" y2="13.75" />
      <path d="M4.5 13.75 L3.25 13.75 C2.698 13.75 2.25 13.302 2.25 12.75 L2.25 11.5" />
      <line x1="2.25" y1="9.25" x2="2.25" y2="6.75" />
      <rect x="5.5" y="5.5" width="5" height="5" rx="1" />
    </Icon>
  )
}

function SelectBoxIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="1.75" y="3.75" width="12.5" height="8.5" rx="2" />
      <line x1="4.5" y1="8" x2="6.5" y2="8" />
      <path d="M8.75 7.25 L10.25 8.75 L11.75 7.25" />
    </Icon>
  )
}

function SelectedRowIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="1.75" y="4.25" width="12.5" height="7.5" rx="2" />
      <path d="M4 8 L5.25 9.25 L7.25 6.75" />
      <line x1="9.5" y1="8" x2="11.75" y2="8" />
    </Icon>
  )
}

function SideSheetIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M8.25 2.75 L4.25 2.75 C3.145 2.75 2.25 3.645 2.25 4.75 L2.25 11.25 C2.25 12.355 3.145 13.25 4.25 13.25 L8.25 13.25" />
      <path d="M8.25 2.75 L11.75 2.75 C12.855 2.75 13.75 3.645 13.75 4.75 L13.75 11.25 C13.75 12.355 12.855 13.25 11.75 13.25 L8.25 13.25 L8.25 2.75 Z" />
      <line x1="10" y1="5.75" x2="12" y2="5.75" />
      <line x1="10" y1="8.25" x2="12" y2="8.25" />
    </Icon>
  )
}

function SidebarLeftIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="2.75" width="11.5" height="10.5" rx="2" />
      <line x1="6" y1="2.75" x2="6" y2="13.25" />
    </Icon>
  )
}

function SkeletonLoaderIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="4.5" cy="4.25" r="2.25" />
      <line x1="9.25" y1="4.25" x2="13.75" y2="4.25" />
      <line x1="2.25" y1="9.75" x2="13.75" y2="9.75" />
      <line x1="2.25" y1="13" x2="9.75" y2="13" />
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

function SliderHorizontalIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <line x1="2.25" y1="8" x2="4" y2="8" />
      <circle cx="6.25" cy="8" r="2.25" />
      <line x1="8.5" y1="8" x2="13.75" y2="8" />
    </Icon>
  )
}

function SmartphoneIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="4" y="1.75" width="8" height="12.5" rx="2" />
      <line x1="7" y1="11.75" x2="9" y2="11.75" />
    </Icon>
  )
}

function SolutionStepsIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2 13.75 L5.2 13.75 C5.642 13.75 6 13.392 6 12.95 L6 11.05 C6 10.608 6.358 10.25 6.8 10.25 L9.2 10.25 C9.642 10.25 10 9.892 10 9.45 L10 7.55 C10 7.108 10.358 6.75 10.8 6.75 L14 6.75" />
      <path d="M9.5 3.25 L11 4.75 L14 1.75" />
    </Icon>
  )
}

function SortColumnIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="1.75" y="2.25" width="7.25" height="11.5" rx="2" />
      <line x1="1.75" y1="5.75" x2="9" y2="5.75" />
      <line x1="12.25" y1="2.75" x2="12.25" y2="13.25" />
      <path d="M10.5 11.5 L12.25 13.25 L14 11.5" />
    </Icon>
  )
}

function SphereIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="8" cy="8" r="6" />
      <path d="M2 8 A6 2.25 0 0 0 14 8" />
    </Icon>
  )
}

function SpringIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <line x1="4.5" y1="2" x2="11.5" y2="2" />
      <line x1="4.5" y1="14" x2="11.5" y2="14" />
      <path d="M8 2 L10.721 3.361 C11.197 3.599 11.151 4.292 10.648 4.465 L5.73 6.155 C5.182 6.344 5.193 7.123 5.746 7.296 L10.254 8.704 C10.807 8.877 10.818 9.656 10.27 9.845 L5.352 11.535 C4.849 11.708 4.803 12.401 5.279 12.639 L8 14" />
    </Icon>
  )
}

function StarIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M8.454 3.234 L9.646 5.819 C9.719 5.977 9.869 6.085 10.041 6.106 L12.868 6.441 C13.291 6.491 13.461 7.015 13.148 7.305 L11.059 9.237 C10.931 9.355 10.874 9.531 10.908 9.702 L11.462 12.493 C11.546 12.912 11.1 13.235 10.728 13.027 L8.244 11.637 C8.092 11.552 7.908 11.552 7.756 11.637 L5.272 13.027 C4.9 13.235 4.454 12.912 4.538 12.493 L5.092 9.702 C5.126 9.531 5.069 9.355 4.941 9.237 L2.852 7.305 C2.539 7.015 2.709 6.491 3.132 6.441 L5.959 6.106 C6.131 6.085 6.281 5.977 6.354 5.819 L7.546 3.234 C7.725 2.847 8.275 2.847 8.454 3.234 Z" />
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

function SwapSquareIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="2.25" width="11.5" height="11.5" rx="2" />
      <path d="M4.75 6.5 L11.25 6.5 L9.5 4.75" />
      <path d="M11.25 9.5 L4.75 9.5 L6.5 11.25" />
    </Icon>
  )
}

function TableIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="2.75" width="11.5" height="10.5" rx="2" />
      <line x1="2.25" y1="6.25" x2="13.75" y2="6.25" />
      <line x1="2.25" y1="9.75" x2="13.75" y2="9.75" />
      <line x1="6.75" y1="2.75" x2="6.75" y2="13.25" />
    </Icon>
  )
}

function TabletIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.5" y="1.75" width="11" height="12.5" rx="2" />
      <line x1="7" y1="11.75" x2="9" y2="11.75" />
    </Icon>
  )
}

function TabsIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="2.75" width="11.5" height="10.5" rx="2" />
      <path d="M7.25 2.75 L7.25 5 C7.25 5.552 7.698 6 8.25 6 L13.75 6" />
      <line x1="10.5" y1="2.75" x2="10.5" y2="6" />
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

function TagInputIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="1.75" y="3.75" width="12.5" height="8.5" rx="2" />
      <rect x="3.25" y="6.25" width="5.5" height="3.5" rx="1.75" />
      <line x1="10.25" y1="8" x2="12.75" y2="8" />
      <line x1="11.5" y1="6.75" x2="11.5" y2="9.25" />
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

function TextCursorIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5.25 2.25 H6 A2 2 0 0 1 8 4.25 A2 2 0 0 1 10 2.25 H10.75" />
      <path d="M5.25 13.75 H6 A2 2 0 0 0 8 11.75 A2 2 0 0 0 10 13.75 H10.75" />
      <line x1="8" y1="4.25" x2="8" y2="11.75" />
    </Icon>
  )
}

function TextInputIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="1.75" y="3.75" width="12.5" height="8.5" rx="2" />
      <line x1="5" y1="6.25" x2="5" y2="9.75" />
    </Icon>
  )
}

function TextTruncateIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <line x1="2.25" y1="5" x2="13.75" y2="5" />
      <line x1="2.25" y1="10.5" x2="7.25" y2="10.5" />
      <circle cx="9.5" cy="10.5" r="0.825" fill="currentColor" stroke="none" />
      <circle cx="11.75" cy="10.5" r="0.825" fill="currentColor" stroke="none" />
      <circle cx="14" cy="10.5" r="0.825" fill="currentColor" stroke="none" />
    </Icon>
  )
}

function TextareaIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="2.75" width="11.5" height="10.5" rx="2" />
      <line x1="4.75" y1="5.75" x2="11.25" y2="5.75" />
      <line x1="4.75" y1="8.25" x2="9.25" y2="8.25" />
      <line x1="11.75" y1="8.75" x2="8.75" y2="11.75" />
      <line x1="11.75" y1="11" x2="11" y2="11.75" />
    </Icon>
  )
}

function ThemeToggleIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M8 5.25 A2.75 2.75 0 1 0 10.75 8 A2.125 2.125 0 0 1 8 5.25 Z" />
      <line x1="13" y1="8" x2="14.25" y2="8" />
      <line x1="11.536" y1="11.536" x2="12.419" y2="12.419" />
      <line x1="8" y1="13" x2="8" y2="14.25" />
      <line x1="4.464" y1="11.536" x2="3.581" y2="12.419" />
      <line x1="3" y1="8" x2="1.75" y2="8" />
      <line x1="4.464" y1="4.464" x2="3.581" y2="3.581" />
      <line x1="8" y1="3" x2="8" y2="1.75" />
    </Icon>
  )
}

function TimeFieldIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M7.694 12.25 L3.75 12.25 C2.645 12.25 1.75 11.355 1.75 10.25 L1.75 5.75 C1.75 4.645 2.645 3.75 3.75 3.75 L12.5 3.75 C13.466 3.75 14.25 4.534 14.25 5.5 L14.25 7.25" />
      <line x1="4.25" y1="8" x2="8.25" y2="8" />
      <circle cx="11.75" cy="11.75" r="2.5" />
      <path d="M11.75 10.875 L11.75 11.75 L12.458 12.281" />
    </Icon>
  )
}

function TimePickerIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M6.75 3.375 L8 2.125 L9.25 3.375" />
      <rect x="1.75" y="5.75" width="12.5" height="4.5" rx="1.5" />
      <line x1="4" y1="8" x2="6.5" y2="8" />
      <line x1="9.5" y1="8" x2="12" y2="8" />
      <path d="M6.75 12.625 L8 13.875 L9.25 12.625" />
    </Icon>
  )
}

function ToggleListIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3.022 2.75 L4.478 2.75 C4.894 2.75 5.128 3.229 4.872 3.557 L4.145 4.493 C3.944 4.75 3.556 4.75 3.355 4.493 L2.628 3.557 C2.372 3.229 2.606 2.75 3.022 2.75 Z" />
      <line x1="7.75" y1="3.75" x2="13.75" y2="3.75" />
      <line x1="7.75" y1="7.75" x2="12.25" y2="7.75" />
      <path d="M3.557 10.878 L4.493 11.605 C4.75 11.806 4.75 12.194 4.493 12.395 L3.557 13.122 C3.229 13.378 2.75 13.144 2.75 12.728 L2.75 11.272 C2.75 10.856 3.229 10.622 3.557 10.878 Z" />
      <line x1="7.75" y1="12" x2="13.75" y2="12" />
    </Icon>
  )
}

function ToggleOnIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="1.75" y="3.75" width="12.5" height="8.5" rx="4.25" />
      <circle cx="10" cy="8" r="1.75" />
    </Icon>
  )
}

function TooltipIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4.25 3 L11.75 3 C12.855 3 13.75 3.895 13.75 5 L13.75 8.625 C13.75 9.661 12.911 10.5 11.875 10.5 L10 10.5 L8 13 L6 10.5 L4.125 10.5 C3.089 10.5 2.25 9.661 2.25 8.625 L2.25 5 C2.25 3.895 3.145 3 4.25 3 Z" />
      <line x1="5" y1="6.75" x2="11" y2="6.75" />
    </Icon>
  )
}

function TooltipInfoIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4.25 3 L11.75 3 C12.855 3 13.75 3.895 13.75 5 L13.75 8.625 C13.75 9.661 12.911 10.5 11.875 10.5 L10 10.5 L8 13 L6 10.5 L4.125 10.5 C3.089 10.5 2.25 9.661 2.25 8.625 L2.25 5 C2.25 3.895 3.145 3 4.25 3 Z" />
      <circle cx="8" cy="5.25" r="0.825" fill="currentColor" stroke="none" />
      <line x1="8" y1="7" x2="8" y2="8.75" />
    </Icon>
  )
}

function TopBannerIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="1.75" y="2.25" width="12.5" height="4.75" rx="1" />
      <line x1="4" y1="4.625" x2="8" y2="4.625" />
      <line x1="10.5" y1="3.875" x2="12" y2="5.375" />
      <line x1="12" y1="3.875" x2="10.5" y2="5.375" />
      <path d="M2.25 9.25 L2.25 11.75 C2.25 12.855 3.145 13.75 4.25 13.75 L11.75 13.75 C12.855 13.75 13.75 12.855 13.75 11.75 L13.75 9.25" />
    </Icon>
  )
}

function TourHotspotIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="8" cy="8" r="2.5" />
      <circle cx="8" cy="8" r="5.75" />
    </Icon>
  )
}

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

function TreeViewIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="2.25" width="3.5" height="3.5" rx="1" />
      <line x1="7.75" y1="4" x2="13.75" y2="4" />
      <path d="M4 5.75 V11.75 H6.5" />
      <line x1="4" y1="8" x2="6.5" y2="8" />
      <line x1="8.75" y1="8" x2="13.75" y2="8" />
      <line x1="8.75" y1="11.75" x2="13.75" y2="11.75" />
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

function TypeIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2.75 4.25 L2.75 3.35 C2.75 3.019 3.019 2.75 3.35 2.75 L12.65 2.75 C12.981 2.75 13.25 3.019 13.25 3.35 L13.25 4.25" />
      <line x1="8" y1="2.75" x2="8" y2="13.25" />
      <line x1="6" y1="13.25" x2="10" y2="13.25" />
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

function UploadIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <line x1="8" y1="9.25" x2="8" y2="2.25" />
      <path d="M4.75 5.5 L8 2.25 L11.25 5.5" />
      <path d="M2.5 10.5 L2.5 12 C2.5 12.828 3.172 13.5 4 13.5 L12 13.5 C12.828 13.5 13.5 12.828 13.5 12 L13.5 10.5" />
    </Icon>
  )
}

function UserCircleIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="8" cy="8" r="6" />
      <circle cx="8" cy="6.25" r="2" />
      <path d="M4.25 12.75 C5.1 11.3 6.45 10.5 8 10.5 C9.55 10.5 10.9 11.3 11.75 12.75" />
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

function VerticalTimelineIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="3.5" cy="4.5" r="1.25" />
      <line x1="3.5" y1="5.75" x2="3.5" y2="10.25" />
      <circle cx="3.5" cy="11.5" r="1.25" />
      <rect x="7.25" y="2.75" width="7" height="3.5" rx="1" />
      <rect x="7.25" y="9.75" width="7" height="3.5" rx="1" />
    </Icon>
  )
}

// The same drawing as CloseIcon, under the name shadcn pieces import.
const XIcon = CloseIcon

// Fix 03 Part 4: Data Table header menu and kinds, the Toolbar dock demo.
function ArrowLeftToLineIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform="rotate(180 8 8)">
        <line x1="2.5" y1="8" x2="10.5" y2="8" />
        <path d="M6.75 4.25 L10.5 8 L6.75 11.75" />
        <line x1="13.5" y1="3" x2="13.5" y2="13" />
      </g>
    </Icon>
  )
}

function ArrowRightToLineIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <line x1="2.5" y1="8" x2="10.5" y2="8" />
      <path d="M6.75 4.25 L10.5 8 L6.75 11.75" />
      <line x1="13.5" y1="3" x2="13.5" y2="13" />
    </Icon>
  )
}

function HashIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <line x1="2.75" y1="6" x2="13.25" y2="6" />
      <line x1="2.75" y1="10" x2="13.25" y2="10" />
      <line x1="7" y1="2.25" x2="5.75" y2="13.75" />
      <line x1="10.25" y1="2.25" x2="9" y2="13.75" />
    </Icon>
  )
}

function CalendarIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="3.25" width="11.5" height="10.5" rx="2" />
      <line x1="5.5" y1="1.75" x2="5.5" y2="4.5" />
      <line x1="10.5" y1="1.75" x2="10.5" y2="4.5" />
      <line x1="2.25" y1="7" x2="13.75" y2="7" />
    </Icon>
  )
}

function CalendarCheckIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M8.5 13.75 L4.25 13.75 C3.145 13.75 2.25 12.855 2.25 11.75 L2.25 5.25 C2.25 4.145 3.145 3.25 4.25 3.25 L11.75 3.25 C12.855 3.25 13.75 4.145 13.75 5.25 L13.75 8.25" />
      <line x1="5.5" y1="1.75" x2="5.5" y2="4.5" />
      <line x1="10.5" y1="1.75" x2="10.5" y2="4.5" />
      <line x1="2.25" y1="7" x2="13.75" y2="7" />
      <path d="M9.75 11.75 L11.25 13.25 L14 10.5" />
    </Icon>
  )
}

function SchoolIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2.25 11.75 L2.25 10.75 C2.25 9.922 2.922 9.25 3.75 9.25 L3.75 9.25 C4.578 9.25 5.25 8.578 5.25 7.75 L5.25 7.75 C5.25 6.922 5.922 6.25 6.75 6.25 L9.25 6.25 C10.078 6.25 10.75 6.922 10.75 7.75 L10.75 7.75 C10.75 8.578 11.422 9.25 12.25 9.25 L12.25 9.25 C13.078 9.25 13.75 9.922 13.75 10.75 L13.75 11.75 C13.75 12.855 12.855 13.75 11.75 13.75 L4.25 13.75 C3.145 13.75 2.25 12.855 2.25 11.75 Z" />
      <line x1="8" y1="6.25" x2="8" y2="2.625" />
      <path d="M8.805 2.043 L9.375 2.25 C9.842 2.42 9.842 3.08 9.375 3.25 L8.805 3.457 C8.414 3.6 8 3.31 8 2.893 L8 2.607 C8 2.19 8.414 1.9 8.805 2.043 Z" />
      <path d="M6.75 13.75 L6.75 11.8 C6.75 11.358 7.108 11 7.55 11 L8.45 11 C8.892 11 9.25 11.358 9.25 11.8 L9.25 13.75" />
    </Icon>
  )
}

function UsersIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="6" cy="5.25" r="2.5" />
      <path d="M1.75 13.5 C2.25 11.25 3.9 9.75 6 9.75 C8.1 9.75 9.75 11.25 10.25 13.5" />
      <path d="M10.25 2.85 A2.5 2.5 0 0 1 10.25 7.65" />
      <path d="M11.75 10 C12.9 10.5 13.7 11.8 14 13.5" />
    </Icon>
  )
}

function WalletIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2" y="4" width="12" height="9.5" rx="2" />
      <path d="M4 4 L10.5 2.25 C11.2 2.05 11.75 2.5 11.75 3.25 V4" />
      <circle cx="11" cy="8.75" r="0.66" fill="currentColor" stroke="none" />
    </Icon>
  )
}

function SettingsIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M6.663 3.269 L6.631 2.646 C6.611 2.246 6.93 1.91 7.33 1.91 L8.67 1.91 C9.07 1.91 9.389 2.246 9.369 2.646 L9.337 3.269 C9.324 3.532 9.459 3.779 9.686 3.911 L10.698 4.495 C10.926 4.626 11.208 4.619 11.428 4.476 L11.953 4.137 C12.289 3.92 12.739 4.028 12.939 4.375 L13.609 5.535 C13.809 5.882 13.678 6.326 13.322 6.508 L12.766 6.793 C12.532 6.912 12.385 7.153 12.385 7.416 L12.385 8.584 C12.385 8.847 12.532 9.088 12.766 9.207 L13.322 9.492 C13.678 9.674 13.809 10.118 13.609 10.465 L12.939 11.625 C12.739 11.972 12.289 12.08 11.953 11.863 L11.428 11.524 C11.208 11.381 10.926 11.374 10.698 11.505 L9.686 12.089 C9.459 12.221 9.324 12.468 9.337 12.731 L9.369 13.354 C9.389 13.754 9.07 14.09 8.67 14.09 L7.33 14.09 C6.93 14.09 6.611 13.754 6.631 13.354 L6.663 12.731 C6.676 12.468 6.541 12.221 6.314 12.089 L5.302 11.505 C5.074 11.374 4.792 11.381 4.572 11.524 L4.047 11.863 C3.711 12.08 3.261 11.972 3.061 11.625 L2.391 10.465 C2.191 10.118 2.322 9.674 2.678 9.492 L3.234 9.207 C3.468 9.088 3.615 8.847 3.615 8.584 L3.615 7.416 C3.615 7.153 3.468 6.912 3.234 6.793 L2.678 6.508 C2.322 6.326 2.191 5.882 2.391 5.535 L3.061 4.375 C3.261 4.028 3.711 3.92 4.047 4.137 L4.572 4.476 C4.792 4.619 5.074 4.626 5.302 4.495 L6.314 3.911 C6.541 3.779 6.676 3.532 6.663 3.269 Z" />
      <circle cx="8" cy="8" r="2" />
    </Icon>
  )
}

function NumberFormatIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2 6.25 L2.75 5.75 C3.071 5.536 3.5 5.766 3.5 6.151 L3.5 10.75" />
      <path d="M5.75 7 A1.5 1.5 0 0 1 8.75 7 C8.75 8.1 7.9 8.9 5.75 10.75 H8.75" />
      <path d="M10.75 5.25 H13.75 L11.95 7.4 A1.6 1.6 0 1 1 10.85 10.3" />
    </Icon>
  )
}

function BeforeAfterIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2" y="2.75" width="12" height="10.5" rx="2" />
      <line x1="8" y1="2.75" x2="8" y2="6.25" />
      <line x1="8" y1="9.75" x2="8" y2="13.25" />
      <circle cx="8" cy="8" r="1.75" />
    </Icon>
  )
}

function SlideToStopIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="8" cy="5.75" r="3" />
      <line x1="4.25" y1="3.2" x2="5.6" y2="1.85" />
      <line x1="11.75" y1="3.2" x2="10.4" y2="1.85" />
      <path d="M8 4.25 L8 5.75 L8.866 6.25" />
      <circle cx="3.75" cy="12" r="1.75" />
      <line x1="7.05" y1="12" x2="13" y2="12" />
      <path d="M11.75 10.5 L12.826 11.576 C13.06 11.81 13.06 12.19 12.826 12.424 L11.75 13.5" />
    </Icon>
  )
}

function HoldToRecordIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M8 2 A6 6 0 1 1 2 8" />
      <circle cx="8" cy="8" r="3.25" />
    </Icon>
  )
}

function ContextWindowIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2 5 L2 3 C2 2.448 2.448 2 3 2 L5 2" />
      <path d="M11 2 L13 2 C13.552 2 14 2.448 14 3 L14 5" />
      <path d="M14 11 L14 13 C14 13.552 13.552 14 13 14 L11 14" />
      <path d="M5 14 L3 14 C2.448 14 2 13.552 2 13 L2 11" />
      <line x1="5" y1="5.25" x2="11" y2="5.25" />
      <line x1="5" y1="8" x2="11" y2="8" />
      <line x1="5" y1="10.75" x2="8.5" y2="10.75" />
    </Icon>
  )
}

function PointerIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3.042 3.824 L6.415 12.071 C6.623 12.578 7.345 12.565 7.534 12.051 L8.654 9.01 C8.715 8.845 8.845 8.715 9.01 8.654 L12.051 7.534 C12.565 7.345 12.578 6.623 12.071 6.415 L3.824 3.042 C3.332 2.84 2.84 3.332 3.042 3.824 Z" />
      <line x1="8.793" y1="8.793" x2="13.25" y2="13.25" />
    </Icon>
  )
}

function PromptComposerIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="1.75" y="4" width="12.5" height="8" rx="2" />
      <line x1="4.25" y1="8" x2="7.25" y2="8" />
      <line x1="10.75" y1="10" x2="10.75" y2="6.25" />
      <path d="M9.25 7.75 L10.75 6.25 L12.25 7.75" />
    </Icon>
  )
}

function StopIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3" y="3" width="10" height="10" rx="1.5" />
    </Icon>
  )
}

function WavesIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2 4.75 Q3 3.75 4 4.75 T6 4.75 T8 4.75 T10 4.75 T12 4.75 T14 4.75" />
      <path d="M2 8 Q3 7 4 8 T6 8 T8 8 T10 8 T12 8 T14 8" />
      <path d="M2 11.25 Q3 10.25 4 11.25 T6 11.25 T8 11.25 T10 11.25 T12 11.25 T14 11.25" />
    </Icon>
  )
}

function LogOutIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M6.25 2.25 L4.75 2.25 C3.922 2.25 3.25 2.922 3.25 3.75 L3.25 12.25 C3.25 13.078 3.922 13.75 4.75 13.75 L6.25 13.75" />
      <line x1="6.75" y1="8" x2="13.5" y2="8" />
      <path d="M10.5 5 L13.5 8 L10.5 11" />
    </Icon>
  )
}

function CreditCardIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="1.75" y="3.25" width="12.5" height="9.5" rx="2" />
      <line x1="1.75" y1="6.5" x2="14.25" y2="6.5" />
      <line x1="4" y1="10" x2="6.5" y2="10" />
    </Icon>
  )
}

function AppShellIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.25" y="2.75" width="11.5" height="10.5" rx="2" />
      <line x1="2.25" y1="6" x2="13.75" y2="6" />
      <line x1="6" y1="6" x2="6" y2="13.25" />
    </Icon>
  )
}

function BrandIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4.086 4.164 L5.664 2.586 C6.039 2.211 6.548 2 7.078 2 L8.922 2 C9.452 2 9.961 2.211 10.336 2.586 L11.914 4.164 C12.289 4.539 12.5 5.048 12.5 5.578 L12.5 12 C12.5 13.105 11.605 14 10.5 14 L5.5 14 C4.395 14 3.5 13.105 3.5 12 L3.5 5.578 C3.5 5.048 3.711 4.539 4.086 4.164 Z" />
      <circle cx="8" cy="4.75" r="0.75" />
      <path
        d="M8.366 8.081 L8.729 8.904 C8.787 9.036 8.911 9.126 9.055 9.141 L9.95 9.232 C10.296 9.267 10.436 9.696 10.176 9.928 L9.505 10.527 C9.398 10.623 9.35 10.77 9.381 10.91 L9.571 11.79 C9.645 12.13 9.28 12.395 8.979 12.22 L8.201 11.767 C8.077 11.695 7.923 11.695 7.799 11.767 L7.021 12.22 C6.72 12.395 6.355 12.13 6.429 11.79 L6.619 10.91 C6.65 10.77 6.602 10.623 6.495 10.527 L5.824 9.928 C5.564 9.696 5.704 9.267 6.05 9.232 L6.945 9.141 C7.089 9.126 7.213 9.036 7.271 8.904 L7.634 8.081 C7.774 7.762 8.226 7.762 8.366 8.081 Z"
        fill="currentColor"
        fillRule="evenodd"
        stroke="none"
      />
    </Icon>
  )
}

function PilcrowIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M8.5 2.75 H6.5 A2.875 2.875 0 0 0 6.5 8.5 H8.5" />
      <line x1="8.5" y1="2.75" x2="8.5" y2="13.25" />
      <line x1="11.5" y1="2.75" x2="11.5" y2="13.25" />
      <line x1="8.5" y1="2.75" x2="13" y2="2.75" />
    </Icon>
  )
}

function LayoutFooterIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2.25 7.5 L2.25 4.25 C2.25 3.145 3.145 2.25 4.25 2.25 L11.75 2.25 C12.855 2.25 13.75 3.145 13.75 4.25 L13.75 7.5" />
      <rect x="2.25" y="9.75" width="11.5" height="4" rx="1" />
    </Icon>
  )
}

function PricingColumnsIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4.75 4.75 L3 4.75 C2.448 4.75 2 5.198 2 5.75 L2 11.75 C2 12.302 2.448 12.75 3 12.75 L4.875 12.75" />
      <path d="M11.25 4.75 L13 4.75 C13.552 4.75 14 5.198 14 5.75 L14 11.75 C14 12.302 13.552 12.75 13 12.75 L11.125 12.75" />
      <rect x="4.75" y="2" width="6.5" height="12" rx="2" />
      <path d="M9.17 6.83 C8.99 6.47 8.576 6.29 8 6.29 C7.28 6.29 6.83 6.65 6.83 7.136 C6.83 8.36 9.17 7.73 9.17 8.864 C9.17 9.35 8.72 9.71 8 9.71 C7.37 9.71 6.92 9.476 6.74 9.08 M8 5.75 V6.29 M8 9.71 V10.25" />
    </Icon>
  )
}

function CloudRainIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4.75 10 A2.75 2.75 0 0 1 4.5 4.5 A3.5 3.5 0 0 1 11 4 A3 3 0 0 1 11 10 Z" />
      <line x1="5.5" y1="12" x2="5" y2="14" />
      <line x1="8.25" y1="12" x2="7.75" y2="14" />
      <line x1="11" y1="12" x2="10.5" y2="14" />
    </Icon>
  )
}

function MapPinIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M8 14 C8 14 3.25 10 3.25 6.75 A4.75 4.75 0 0 1 12.75 6.75 C12.75 10 8 14 8 14 Z" />
      <circle cx="8" cy="6.75" r="1.75" />
    </Icon>
  )
}

function LifeRingIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M14 8 A6 6 0 1 1 2 8 A6 6 0 1 1 14 8 Z M10.75 8 A2.75 2.75 0 1 0 5.25 8 A2.75 2.75 0 1 0 10.75 8 Z" />
      <line x1="9.94" y1="6.06" x2="12.24" y2="3.76" />
      <line x1="6.06" y1="6.06" x2="3.76" y2="3.76" />
      <line x1="9.94" y1="9.94" x2="12.24" y2="12.24" />
      <line x1="6.06" y1="9.94" x2="3.76" y2="12.24" />
    </Icon>
  )
}

function SurfboardIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12.596 3.404 C12.773 7.116 9.768 10.475 6.763 12.419 C5.172 13.303 2.697 10.828 3.581 9.237 C5.525 6.232 8.884 3.227 12.596 3.404 Z" />
      <line x1="10.475" y1="5.525" x2="5.879" y2="10.121" />
    </Icon>
  )
}

export type { IconComponent, IconProps }

// asterisk (symbols): the mark on Sign in and in the Strip sidebar.
function AsteriskIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <line x1="8" y1="2.5" x2="8" y2="13.5" />
      <line x1="3.237" y1="5.25" x2="12.763" y2="10.75" />
      <line x1="12.763" y1="5.25" x2="3.237" y2="10.75" />
    </Icon>
  )
}

// Batch 30, for Elísio: volume, play, mail, lock, log-in, award, coffee.
function VolumeIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3.05 6 L4.75 6 L6.657 4.239 C7.17 3.766 8 4.13 8 4.827 L8 11.173 C8 11.87 7.17 12.234 6.657 11.761 L4.75 10 L3.05 10 C2.608 10 2.25 9.642 2.25 9.2 L2.25 6.8 C2.25 6.358 2.608 6 3.05 6 Z" />
      <path d="M10.5 5.75 A3.25 3.25 0 0 1 10.5 10.25" />
      <path d="M12.25 3.75 A6 6 0 0 1 12.25 12.25" />
    </Icon>
  )
}

function PlayIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M6.537 3.728 L11.924 7.156 C12.542 7.549 12.542 8.451 11.924 8.844 L6.537 12.272 C5.871 12.696 5 12.217 5 11.428 L5 4.572 C5 3.783 5.871 3.304 6.537 3.728 Z" />
    </Icon>
  )
}

function MailIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2" y="3.25" width="12" height="9.5" rx="2" />
      <path d="M2.064 4.76 L8 9 L13.936 4.76" />
    </Icon>
  )
}

function LockIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5.25 7 V5 A2.75 2.75 0 0 1 10.75 5 V7" />
      <rect x="3" y="7" width="10" height="7" rx="2" />
      <line x1="8" y1="9.75" x2="8" y2="11.25" />
    </Icon>
  )
}

function LogInIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M9.75 2.25 L11.25 2.25 C12.078 2.25 12.75 2.922 12.75 3.75 L12.75 12.25 C12.75 13.078 12.078 13.75 11.25 13.75 L9.75 13.75" />
      <line x1="2.5" y1="8" x2="9.25" y2="8" />
      <path d="M6.25 5 L9.25 8 L6.25 11" />
    </Icon>
  )
}

function AwardIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="8" cy="6" r="4.25" />
      <circle cx="8" cy="6" r="1.75" />
      <path d="M5.6 9.5 L4.75 14 L8 12.25 L11.25 14 L10.4 9.5" />
    </Icon>
  )
}

// keyboard (iconmcp, devices): the Shortcut Sheet.
function KeyboardIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="1.75" y="3.5" width="12.5" height="9" rx="2" />
      <circle cx="4.5" cy="6.5" r="0.66" fill="currentColor" stroke="none" />
      <circle cx="6.85" cy="6.5" r="0.66" fill="currentColor" stroke="none" />
      <circle cx="9.15" cy="6.5" r="0.66" fill="currentColor" stroke="none" />
      <circle cx="11.5" cy="6.5" r="0.66" fill="currentColor" stroke="none" />
      <line x1="5.25" y1="9.5" x2="10.75" y2="9.5" />
    </Icon>
  )
}

function CoffeeIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2.5 6.25 L11 6.25 L11 11.75 C11 12.855 10.105 13.75 9 13.75 L4.5 13.75 C3.395 13.75 2.5 12.855 2.5 11.75 L2.5 6.25 Z" />
      <path d="M11 7.75 L12.55 7.75 C13.213 7.75 13.75 8.287 13.75 8.95 L13.75 10.05 C13.75 10.713 13.213 11.25 12.55 11.25 L11 11.25" />
      <path d="M5.5 4.25 C4.6 3.5 6.4 2.5 5.5 1.75" />
      <path d="M8.25 4.25 C7.35 3.5 9.15 2.5 8.25 1.75" />
    </Icon>
  )
}

function MoveHorizontalIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <line x1="8" y1="3.5" x2="8" y2="12.5" />
      <line x1="2.5" y1="8" x2="5.25" y2="8" />
      <path d="M4.75 5.75 L2.5 8 L4.75 10.25" />
      <line x1="10.75" y1="8" x2="13.5" y2="8" />
      <path d="M11.25 5.75 L13.5 8 L11.25 10.25" />
    </Icon>
  )
}

function ColumnChartIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2.25 2.25 L2.25 12.75 C2.25 13.302 2.698 13.75 3.25 13.75 L13.75 13.75" />
      <line x1="5.5" y1="11" x2="5.5" y2="8.5" />
      <line x1="8.75" y1="11" x2="8.75" y2="4.75" />
      <line x1="12" y1="11" x2="12" y2="6.75" />
    </Icon>
  )
}

export {
  MoveHorizontalIcon,
  ColumnChartIcon,
  VolumeIcon,
  PlayIcon,
  MailIcon,
  LockIcon,
  LogInIcon,
  AwardIcon,
  CoffeeIcon,
  AsteriskIcon,
  LayoutFooterIcon,
  PricingColumnsIcon,
  CloudRainIcon,
  MapPinIcon,
  LifeRingIcon,
  SurfboardIcon,
  AppShellIcon,
  BrandIcon,
  PilcrowIcon,
  CreditCardIcon,
  LogOutIcon,
  WavesIcon,
  AiSparkleFilledIcon,
  ArrowLeftToLineIcon,
  ArrowRightToLineIcon,
  CalendarCheckIcon,
  CalendarIcon,
  HashIcon,
  SchoolIcon,
  SettingsIcon,
  UsersIcon,
  WalletIcon,
  AccordionOpenIcon,
  AlertDialogIcon,
  AlignCenterIcon,
  AlignLeftIcon,
  AlignRightIcon,
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  ArrowUpRightIcon,
  BarChartIcon,
  BellIcon,
  BoldIcon,
  BookOpenIcon,
  BookmarkIcon,
  BoxIcon,
  BreadcrumbIcon,
  ButtonGroupIcon,
  ButtonIcon,
  CarouselIcon,
  CheckIcon,
  CheckboxCheckedIcon,
  CheckboxGroupIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  ChevronsUpDownIcon,
  CircleAlertIcon,
  CircleCheckIcon,
  CircleDashedIcon,
  CircleDotIcon,
  CircleUserIcon,
  ClockIcon,
  CloseIcon,
  CodeIcon,
  CodeSquareIcon,
  CollapseLeftPanelIcon,
  ComboboxIcon,
  CommandIcon,
  CommandPaletteIcon,
  ContextMenuIcon,
  CopyCapturedIcon,
  CopyIcon,
  ForwardIcon,
  MessagePinIcon,
  MessageReplyIcon,
  SmilePlusIcon,
  CropRatioIcon,
  CalendarRangeIcon,
  HalftoneIcon,
  MaximizeIcon,
  RotateCwIcon,
  ZoomInIcon,
  ZoomOutIcon,
  DateFieldIcon,
  DatePickerIcon,
  DiffIcon,
  DividerOrnamentIcon,
  DownloadIcon,
  DrawerIcon,
  DropdownIcon,
  EaseOutIcon,
  ErrorStateIcon,
  ExternalLinkIcon,
  EyeIcon,
  EyeOffIcon,
  FeedLayoutIcon,
  FileArchiveIcon,
  FileCodeIcon,
  FileIcon,
  FileSearchIcon,
  FileTextIcon,
  FileUpIcon,
  FileWarningIcon,
  FilterLinesIcon,
  FloatingToolbarIcon,
  FolderIcon,
  FolderOpenIcon,
  FormFieldsIcon,
  GaugeIcon,
  GenieLampIcon,
  GitBranchIcon,
  GridViewIcon,
  HeadingIcon,
  HighlighterIcon,
  HistoryIcon,
  HomeIcon,
  HorizontalRuleIcon,
  ImageZoomIcon,
  InboxIcon,
  InfoIcon,
  ItalicIcon,
  KeyValueIcon,
  KeyframeIcon,
  KpiCardIcon,
  LabelPillIcon,
  LayersIcon,
  PrismLightIcon,
  LayoutBentoIcon,
  LayoutCardsIcon,
  LayoutDashboardIcon,
  LayoutHeaderIcon,
  LayoutListIcon,
  LayoutSplitIcon,
  LibraryIcon,
  LinkIcon,
  ListDetailIcon,
  ListSearchIcon,
  ListViewIcon,
  LoaderCircleIcon,
  LoaderIcon,
  MagnetIcon,
  MegaphoneIcon,
  MenuIcon,
  MenuSquareIcon,
  MessageIcon,
  MessageQuestionIcon,
  MessagesIcon,
  MinusIcon,
  ModalIcon,
  MonitorIcon,
  MonitorWideIcon,
  MoonIcon,
  MoreHorizontalIcon,
  MotionPathIcon,
  MotionRingIcon,
  MouseScrollIcon,
  ScrollDepthIcon,
  NumberFieldIcon,
  OctagonXIcon,
  OtpIcon,
  OverlayLayoutIcon,
  PageDotsIcon,
  PaletteIcon,
  PanelLeftIcon,
  PanelTopIcon,
  PaperclipIcon,
  PasswordFieldIcon,
  PauseCircleIcon,
  PencilIcon,
  PlusIcon,
  PopoverIcon,
  PromptIcon,
  PushTransitionIcon,
  QuotaBarIcon,
  RadioGroupIcon,
  RangeSliderIcon,
  RefreshCcwIcon,
  RefreshCwIcon,
  RequiredFieldIcon,
  RocketIcon,
  RulerIcon,
  SaveIcon,
  SearchCircleIcon,
  SearchFieldIcon,
  SearchIcon,
  SegmentedControlIcon,
  SelectAllIcon,
  SelectBoxIcon,
  SelectedRowIcon,
  SideSheetIcon,
  SidebarLeftIcon,
  SkeletonLoaderIcon,
  SlashIcon,
  SliderHorizontalIcon,
  SmartphoneIcon,
  SolutionStepsIcon,
  SortColumnIcon,
  SphereIcon,
  SpringIcon,
  StarIcon,
  SunIcon,
  SwapSquareIcon,
  TableIcon,
  TabletIcon,
  TabsIcon,
  TagIcon,
  TagInputIcon,
  TerminalIcon,
  TextCursorIcon,
  TextInputIcon,
  TextTruncateIcon,
  TextareaIcon,
  ThemeToggleIcon,
  TimeFieldIcon,
  TimePickerIcon,
  ToggleListIcon,
  ToggleOnIcon,
  TooltipIcon,
  TooltipInfoIcon,
  TopBannerIcon,
  TourHotspotIcon,
  Trash2Icon,
  TrashIcon,
  TreeViewIcon,
  TriangleAlertIcon,
  TypeIcon,
  UnderlineIcon,
  UploadIcon,
  UserCircleIcon,
  UserIcon,
  VerticalTimelineIcon,
  XIcon,
  NumberFormatIcon,
  BeforeAfterIcon,
  SlideToStopIcon,
  HoldToRecordIcon,
  ContextWindowIcon,
  PointerIcon,
  PromptComposerIcon,
  StopIcon,
  KeyboardIcon,
}
