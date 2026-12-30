const baseProps = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export function SearchIcon(props) {
  return (
    <svg {...baseProps} {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  )
}

export function UserIcon(props) {
  return (
    <svg {...baseProps} {...props}>
      <circle cx="12" cy="8" r="4" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </svg>
  )
}

export function BagIcon(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M6 8h12l1 12H5L6 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  )
}

export function ArrowUpRightIcon(props) {
  return (
    <svg {...baseProps} width={16} height={16} strokeWidth={1.8} {...props}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  )
}

export function ArrowRightIcon(props) {
  return (
    <svg {...baseProps} width={16} height={16} strokeWidth={1.8} {...props}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  )
}

export function ArrowLeftIcon(props) {
  return (
    <svg {...baseProps} width={16} height={16} strokeWidth={1.8} {...props}>
      <path d="M19 12H5" />
      <path d="m11 18-6-6 6-6" />
    </svg>
  )
}

export function TruckIcon(props) {
  return (
    <svg {...baseProps} width={22} height={22} {...props}>
      <path d="M14 17H9" />
      <path d="M19 17h2v-5l-3-4h-4v9" />
      <path d="M14 17V6H3v11h2" />
      <circle cx="7" cy="17" r="2" />
      <circle cx="17" cy="17" r="2" />
    </svg>
  )
}

export function ShieldCheckIcon(props) {
  return (
    <svg {...baseProps} width={22} height={22} {...props}>
      <path d="M12 3 5 6v5c0 4.5 3 8.5 7 10 4-1.5 7-5.5 7-10V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

export function CreditCardIcon(props) {
  return (
    <svg {...baseProps} width={22} height={22} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M3 10h18" />
      <path d="M7 15h4" />
    </svg>
  )
}

export function HeadsetIcon(props) {
  return (
    <svg {...baseProps} width={22} height={22} {...props}>
      <path d="M4 13a8 8 0 0 1 16 0" />
      <rect x="3" y="13" width="3.5" height="6" rx="1.5" />
      <rect x="17.5" y="13" width="3.5" height="6" rx="1.5" />
      <path d="M20 19a3 3 0 0 1-3 2h-3" />
    </svg>
  )
}

export function LaptopIcon(props) {
  return (
    <svg {...baseProps} width={36} height={36} strokeWidth={1.3} {...props}>
      <rect x="4" y="5" width="16" height="11" rx="1.5" />
      <path d="M2 19h20" />
    </svg>
  )
}

export function SmartphoneIcon(props) {
  return (
    <svg {...baseProps} width={36} height={36} strokeWidth={1.3} {...props}>
      <rect x="7" y="3" width="10" height="18" rx="2" />
      <path d="M11 18h2" />
    </svg>
  )
}

export function TabletIcon(props) {
  return (
    <svg {...baseProps} width={36} height={36} strokeWidth={1.3} {...props}>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M11 18h2" />
    </svg>
  )
}

export function MonitorIcon(props) {
  return (
    <svg {...baseProps} width={36} height={36} strokeWidth={1.3} {...props}>
      <rect x="3" y="4" width="18" height="12" rx="1.5" />
      <path d="M8 20h8" />
      <path d="M12 16v4" />
    </svg>
  )
}

export function AccessoriesIcon(props) {
  return (
    <svg {...baseProps} width={36} height={36} strokeWidth={1.3} {...props}>
      <path d="M4 13a8 8 0 0 1 16 0" />
      <rect x="3" y="13" width="4" height="7" rx="2" />
      <rect x="17" y="13" width="4" height="7" rx="2" />
    </svg>
  )
}

export function DesktopIcon(props) {
  return (
    <svg {...baseProps} width={36} height={36} strokeWidth={1.3} {...props}>
      <rect x="6" y="3" width="12" height="18" rx="2" />
      <circle cx="12" cy="16" r="1.5" />
      <path d="M9 7h6" />
    </svg>
  )
}

export function CategoryFallbackIcon({ category, ...props }) {
  switch (category) {
    case 'Laptops':
      return <LaptopIcon {...props} />
    case 'Smartphones':
      return <SmartphoneIcon {...props} />
    case 'Tablets':
      return <TabletIcon {...props} />
    case 'Monitors':
      return <MonitorIcon {...props} />
    case 'Desktops':
      return <DesktopIcon {...props} />
    default:
      return <AccessoriesIcon {...props} />
  }
}

export function MenuIcon(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  )
}

export function CloseIcon(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </svg>
  )
}
