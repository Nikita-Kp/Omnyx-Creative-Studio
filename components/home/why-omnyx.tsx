import Link from 'next/link'
import { WHY_POINTS } from '@/lib/content'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

export function WhyOmnyx() {
  return (
    <section className="on-dark bg-ink py-16 text-paper sm:py-20 lg:py-24" id="why">
      <div className="wrap grid items-start gap-10 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <SectionHeading
            num="04"
            label="Why OMNYX"
            title={
              <>
                From brief to delivery, <em className="text-cyan">without the chaos.</em>
              </>
            }
          />
          <p className="mt-6 max-w-[46ch] text-base leading-relaxed text-mist">
            Clear communication, documented approvals and attention to detail keep creative decisions connected to the
            final result.
          </p>
          <Link href="/about" className="text-link text-link-cyan mt-8">
            Meet your creative partner <span className="arrow" aria-hidden="true">↗</span>
          </Link>
        </Reveal>

        <Reveal delay={0.1}>
          <ol>
            {WHY_POINTS.map((point, index) => (
              <li
                key={point}
                className="grid grid-cols-[44px_1fr] items-baseline gap-4 border-t border-line-dark py-[22px] last:border-b"
              >
                <span className="text-xs font-semibold tracking-[0.12em] text-cyan">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="text-[17px] font-medium leading-[1.45] tracking-[-0.01em] text-paper">{point}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
