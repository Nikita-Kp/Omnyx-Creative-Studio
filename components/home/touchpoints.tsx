import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const ROWS = [
  { term: 'On paper', detail: 'Stationery, brochures & catalogues' },
  { term: 'In hand', detail: 'Packaging, merchandise & kits' },
  { term: 'On screen', detail: 'Websites & digital experiences' },
]

export function Touchpoints() {
  return (
    <section className="bg-aqua py-16 text-ink sm:py-20 lg:py-24" id="touchpoints">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[608px_1fr] lg:gap-20">
        <Reveal>
          <figure>
            <Image
              src="/images/pages/touchpoints.webp"
              alt="Overhead view of coordinated stationery, kraft packaging and print samples with a cyan accent"
              width={608}
              height={460}
              className="aspect-[608/460] w-full rounded-[6px] object-cover"
            />
            <figcaption className="mt-3.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate">
              Material study / Physical brand touchpoints
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={0.1}>
          <SectionHeading num="02" label="A consistent identity" title={<>One brand. <em>Every touchpoint.</em></>} />
          <p className="mt-6 max-w-[46ch] text-base leading-relaxed text-slate">
            A logo is only the beginning. Carry the same visual language through the things people see, hold, wear and
            use.
          </p>
          <dl className="mt-9">
            {ROWS.map((row) => (
              <div
                key={row.term}
                className="grid grid-cols-1 items-baseline gap-1 border-t border-line-light py-[18px] last:border-b sm:grid-cols-[128px_1fr] sm:gap-4"
              >
                <dt className="text-[15px] font-semibold tracking-[-0.01em]">{row.term}</dt>
                <dd className="text-[15px] text-slate">{row.detail}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
