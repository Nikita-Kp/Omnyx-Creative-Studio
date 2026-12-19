import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  num: string
  label: string
  title: ReactNode
  className?: string
}

export function SectionHeading({ num, label, title, className }: SectionHeadingProps) {
  return (
    <div className={cn('flex flex-col gap-5', className)}>
      <span className="eyebrow">
        <span className="num">{num}</span> / {label}
      </span>
      <h2 className="h2">{title}</h2>
    </div>
  )
}
