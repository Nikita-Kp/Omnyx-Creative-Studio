import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { CtaBand } from '@/components/cta-band'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { ValueIconGlyph } from '@/components/service-icon'
import { CREATIVE_VALUES, PROCESS_STEPS, WORKING_PRINCIPLES } from '@/lib/content'

export const metadata: Metadata = {
  title: 'About',
  description:
    'OMNYX is a creative services studio bringing design, branding, print and production coordination together — so every touchpoint feels like the same brand.',
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About / OMNYX"
        title={
          <>
            A creative partner for brands that want to be seen — <em>and remembered.</em>
          </>
        }
        body="OMNYX is a creative services studio bringing design, branding, print and production coordination together under one roof."
      >
        <Link href="/contact" className="pill">
          Start a project <span className="arrow" aria-hidden="true">↗</span>
        </Link>
        <Link href="#process" className="text-link text-link-down text-link-paper">
          See how we work <span className="arrow" aria-hidden="true">↓</span>
        </Link>
      </PageHero>

      <section className="bg-paper pt-14 pb-4 text-ink sm:pt-16 lg:pt-20">
        <div className="wrap">
          <Reveal>
            <figure>
              <Image
                src="/images/pages/about-studio.webp"
                alt="A design studio worktable with stacked paper, folded cyan samples, printed layouts and slim tools"
                width={1280}
                height={520}
                className="aspect-[1280/520] w-full rounded-[6px] object-cover"
              />
              <figcaption className="mt-3.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate">
                Studio study / Paper, ink and material samples
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-16 text-ink sm:py-20 lg:py-24">
        <div className="wrap grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              num="01"
              label="Our perspective"
              title={
                <>
                  A brand is only as strong as its <em>most overlooked touchpoint.</em>
                </>
              }
            />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex flex-col gap-5 text-base leading-relaxed text-slate">
              <p>
                Most businesses do not have a design problem — they have a consistency problem. The logo lives in one
                file, the brochure in another, the signage was made by someone else, and the website was built before
                the rebrand. Each piece is fine on its own. Together, they tell a different story.
              </p>
              <p>
                OMNYX exists to close that gap. We design the identity, prepare it for print, coordinate the vendors
                and check the result — so the card in someone&rsquo;s hand, the board above the door and the page on
                their screen all feel like the same brand.
              </p>
              <p>
                We work best with teams who care about the details but do not want to manage five suppliers to get
                them right. One brief, one point of contact, one clear path from idea to delivery.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-aqua py-16 text-ink sm:py-20 lg:py-24">
        <div className="wrap">
          <Reveal>
            <SectionHeading
              num="02"
              label="Working principles"
              title={
                <>
                  How we work, <em>in four lines.</em>
                </>
              }
              className="max-w-[760px]"
            />
          </Reveal>

          <div className="mt-10 grid gap-x-8 gap-y-10 sm:mt-12 sm:grid-cols-2">
            {WORKING_PRINCIPLES.map((principle, index) => (
              <Reveal key={principle.title} delay={(index % 2) * 0.08}>
                <div className="border-t border-ink/55 pt-5">
                  <span className="text-xs font-semibold tracking-[0.12em] text-slate">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-5 text-xl font-semibold leading-[1.2] tracking-[-0.02em]">{principle.title}</h3>
                  <p className="mt-2.5 max-w-[44ch] text-[15px] leading-relaxed text-slate">{principle.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="on-dark bg-ink py-16 text-paper sm:py-20 lg:py-24">
        <div className="wrap">
          <Reveal>
            <SectionHeading
              num="03"
              label="Creative values"
              title={
                <>
                  What we hold onto <em className="text-cyan">on every project.</em>
                </>
              }
              className="max-w-[760px]"
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:mt-12 lg:grid-cols-3">
            {CREATIVE_VALUES.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.08} className="h-full">
                <article className="flex h-full flex-col rounded-[6px] border border-line-dark bg-ink p-7">
                  <span className="inline-flex size-11 items-center justify-center rounded-[4px] bg-cyan text-ink">
                    <ValueIconGlyph name={value.icon} className="size-5" />
                  </span>
                  <h3 className="mt-6 text-[22px] font-semibold leading-[1.2] tracking-[-0.02em] text-paper">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-mist">{value.copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 text-ink sm:py-20 lg:py-24" id="process">
        <div className="wrap">
          <Reveal>
            <SectionHeading
              num="04"
              label="Our process"
              title={
                <>
                  Eight steps, <em>no guesswork.</em>
                </>
              }
              className="max-w-[760px]"
            />
            <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-slate">
              Every project follows the same path — from the first conversation to the final handover. You always know
              what is happening, what is next and what has been approved.
            </p>
          </Reveal>

          <ol className="mt-10 grid gap-x-6 gap-y-10 sm:mt-12 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, index) => (
              <Reveal key={step.range} delay={(index % 4) * 0.06}>
                <li className="border-t border-ink/55 pt-5">
                  <span className="text-xs font-semibold tracking-[0.12em] text-slate">{step.range}</span>
                  <h3 className="mt-6 text-xl font-semibold leading-[1.2] tracking-[-0.02em]">{step.title}</h3>
                  <p className="mt-2.5 max-w-[30ch] text-sm leading-relaxed text-slate">{step.copy}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        eyebrow="Meet your creative partner"
        title={
          <>
            Bring the brief. <em>We&rsquo;ll bring the path.</em>
          </>
        }
        body="Tell us what you are launching, updating or fixing. We'll come back with a clear scope, a quote and a plan."
      />
    </>
  )
}
