import type { Metadata } from 'next'
import Link from 'next/link'
import { CtaBand } from '@/components/cta-band'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { ServiceGrid } from '@/components/services/service-grid'
import { BRIEF_CHECKLIST, SERVICE_COMBOS } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Twelve connected creative services — branding, print, merchandise, packaging, signage, digital and campaigns — designed, produced and coordinated by OMNYX.',
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services / 01–12"
        title={
          <>
            Everything your brand needs to show up — <em>properly.</em>
          </>
        }
        body="From the first logo to the final hoarding, OMNYX designs, prints and coordinates the work — so every touchpoint looks like it came from the same place."
        image={{
          src: '/images/pages/services-hero.webp',
          alt: 'Stacked paper, dark packaging samples and a folded cyan sheet on a sunlit tabletop',
        }}
      >
        <Link href="/contact" className="pill">
          Start a project <span className="arrow" aria-hidden="true">↗</span>
        </Link>
        <Link href="#capabilities" className="text-link text-link-down text-link-paper">
          Browse the services <span className="arrow" aria-hidden="true">↓</span>
        </Link>
      </PageHero>

      <section className="bg-paper py-16 text-ink sm:py-20 lg:py-24" id="capabilities">
        <div className="wrap">
          <Reveal>
            <SectionHeading
              num="01"
              label="Capabilities"
              title={
                <>
                  Twelve services. <em>One studio.</em>
                </>
              }
              className="max-w-[760px]"
            />
            <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-slate">
              Pick a single service or connect several into one brief. Every engagement starts with a written scope,
              clear specifications and a quote before any work begins.
            </p>
          </Reveal>

          <div className="mt-10 sm:mt-12 lg:mt-14">
            <ServiceGrid />
          </div>
        </div>
      </section>

      <section className="bg-aqua py-16 text-ink sm:py-20 lg:py-24">
        <div className="wrap">
          <Reveal>
            <SectionHeading
              num="02"
              label="Combining capabilities"
              title={
                <>
                  Most projects don&rsquo;t fit <em>in one box.</em>
                </>
              }
              className="max-w-[760px]"
            />
            <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-slate">
              A launch rarely needs just a logo, or just a brochure. We plan the connected pieces together so the
              identity holds from the first proof to the final delivery.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-x-8 gap-y-10 sm:mt-12 md:grid-cols-3">
            {SERVICE_COMBOS.map((combo, index) => (
              <Reveal key={combo.title} delay={index * 0.08}>
                <div className="border-t border-ink/55 pt-5">
                  <span className="text-xs font-semibold tracking-[0.12em] text-slate">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-6 text-xl font-semibold leading-[1.2] tracking-[-0.02em]">{combo.title}</h3>
                  <p className="mt-2.5 max-w-[36ch] text-[15px] leading-relaxed text-slate">{combo.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 text-ink sm:py-20 lg:py-24">
        <div className="wrap grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              num="03"
              label="Preparing your brief"
              title={
                <>
                  A better brief makes <em>better work.</em>
                </>
              }
            />
            <p className="mt-6 max-w-[46ch] text-base leading-relaxed text-slate">
              You do not need a finished specification. Four rough answers are enough for us to come back with a
              sensible scope and a clear quote.
            </p>
            <Link href="/contact" className="text-link text-link-ink mt-8">
              Start your brief <span className="arrow" aria-hidden="true">↗</span>
            </Link>
          </Reveal>

          <Reveal delay={0.1}>
            <ol className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
              {BRIEF_CHECKLIST.map((item, index) => (
                <li key={item.title} className="border-t border-line-light pt-5">
                  <span className="text-xs font-semibold tracking-[0.12em] text-slate">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold tracking-[-0.015em]">{item.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate">{item.copy}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Ready when you are"
        title={
          <>
            Tell us what you need <em>made visible.</em>
          </>
        }
        body="Send a brief, a rough idea or just a deadline. We'll help shape the rest and coordinate what comes next."
      />
    </>
  )
}
