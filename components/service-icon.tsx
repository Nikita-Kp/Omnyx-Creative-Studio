import {
  Boxes,
  Combine,
  FileText,
  Fingerprint,
  Megaphone,
  Monitor,
  Package,
  PanelTop,
  PenTool,
  Printer,
  ScanLine,
  Share2,
  Shirt,
  Signpost,
  Ticket,
  type LucideIcon,
} from 'lucide-react'
import type { ServiceIcon } from '@/lib/content'

const ICONS: Record<ServiceIcon, LucideIcon> = {
  fingerprint: Fingerprint,
  package: Package,
  monitor: Monitor,
  printer: Printer,
  shirt: Shirt,
  boxes: Boxes,
  signpost: Signpost,
  'file-text': FileText,
  megaphone: Megaphone,
  share: Share2,
  ticket: Ticket,
  'panel-top': PanelTop,
}

const VALUE_ICONS = {
  scan: ScanLine,
  pen: PenTool,
  combine: Combine,
} as const

export function ServiceIconGlyph({ name, className }: { name: ServiceIcon; className?: string }) {
  const Icon = ICONS[name]
  return <Icon className={className} aria-hidden="true" />
}

export function ValueIconGlyph({ name, className }: { name: keyof typeof VALUE_ICONS; className?: string }) {
  const Icon = VALUE_ICONS[name]
  return <Icon className={className} aria-hidden="true" />
}
