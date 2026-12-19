import Link from 'next/link'
import { SERVICES } from '@/lib/content'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

export function ServicesPreview() {
  const cards = SERVICES.slice(0, 3)

  return (
    <section className="bg-paper py-16 text-ink sm:py-20 lg:py-24" id="services">
      <div className="wrap">
        <Reveal>
          <SectionHeading
            num="01"
            label="What we do"
            title={
              <>
                Creative thinking.
                <br />
                <em>Real-world results.</em>
              </>
            }
            className="max-w-[760px]"
          />
        </Reveal>

        <div className="mt-10 grid gap-5 sm:mt-12 lg:mt-[60px] lg:grid-cols-3">
          {cards.map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.08} className="h-full">
              <article className="card-lift group flex h-full min-h-[320px] flex-col rounded-[6px] bg-ink px-7 pt-8 pb-7 text-paper">
                <span className="text-xs font-semibold tracking-[0.14em] text-cyan">{service.index} /</span>
                <h3 className="mt-5 text-[22px] font-semibold leading-[1.2] tracking-[-0.02em] text-balance text-paper">
                  {service.title}
                </h3>
                <p className="mt-3.5 max-w-[32ch] text-[15px] leading-relaxed text-mist">{service.copy}</p>
                <Link
                  href={`/services#${service.slug}`}
                  className="mt-auto inline-flex items-center gap-2 pt-11 text-sm font-semibold text-cyan"
                >
                  {service.linkLabel}
                  <span className="arrow inline-block transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true">
                    ↗
                  </span>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[15px] text-slate">One focused need. Or a connected creative brief.</p>
          <Link href="/services" className="text-link text-link-ink">
            Explore all twelve services <span className="arrow" aria-hidden="true">↗</span>
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
