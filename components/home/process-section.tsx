import Link from 'next/link'
import { PROCESS_GROUPS } from '@/lib/content'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

export function ProcessSection() {
  return (
    <section className="bg-paper py-16 text-ink sm:py-20 lg:py-24" id="process">
      <div className="wrap">
        <Reveal>
          <SectionHeading num="05" label="How it comes together" title={<>Good work has <em>a clear path.</em></>} />
        </Reveal>

        <div className="mt-10 grid gap-x-6 gap-y-10 sm:mt-12 sm:grid-cols-2 lg:mt-[60px] lg:grid-cols-4">
          {PROCESS_GROUPS.map((step, index) => (
            <Reveal key={step.range} delay={index * 0.08}>
              <div className="border-t border-ink/55 pt-5">
                <span className="text-xs font-semibold tracking-[0.12em] text-slate">{step.range}</span>
                <h3 className="mt-7 text-xl font-semibold leading-[1.2] tracking-[-0.02em]">{step.title}</h3>
                <p className="mt-2.5 max-w-[30ch] text-sm leading-relaxed text-slate">{step.copy}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12">
          <Link href="/about#process" className="text-link text-link-ink">
            Explore our eight-step process <span className="arrow" aria-hidden="true">↗</span>
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
