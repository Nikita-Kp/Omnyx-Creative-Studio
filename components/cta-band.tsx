import Link from 'next/link'
import type { ReactNode } from 'react'
import { Reveal } from './reveal'

type CtaBandProps = {
  eyebrow: string
  title: ReactNode
  body: string
  href?: string
  label?: string
}

export function CtaBand({ eyebrow, title, body, href = '/contact', label = 'Start a project' }: CtaBandProps) {
  return (
    <section className="bg-cyan py-14 text-ink sm:py-16 lg:py-[76px]">
      <div className="wrap grid items-center gap-8 lg:grid-cols-[1fr_auto] lg:gap-10">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/70">{eyebrow}</p>
          <h2 className="h2 mt-4">{title}</h2>
          <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-ink/80">{body}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <Link href={href} className="pill pill-dark">
            {label} <span className="arrow" aria-hidden="true">↗</span>
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
