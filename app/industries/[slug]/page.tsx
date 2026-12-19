import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Check } from 'lucide-react'
import { CtaBand } from '@/components/cta-band'
import { ProductBrowser } from '@/components/industries/product-browser'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { getIndustryBySlug, getOtherIndustries, getProductsByIndustry } from '@/lib/queries'

export const dynamic = 'force-dynamic'

type Params = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const industry = await getIndustryBySlug(slug)
  if (!industry) return { title: 'Industry not found' }
  return { title: industry.name, description: industry.summary }
}

export default async function IndustryPage({ params }: Params) {
  const { slug } = await params
  const industry = await getIndustryBySlug(slug)
  if (!industry) notFound()

  const [products, otherIndustries] = await Promise.all([
    getProductsByIndustry(industry.id),
    getOtherIndustries(industry.id, 3),
  ])

  const industryLabel = industry.name.toLowerCase()

  return (
    <>
      <section className="on-dark bg-ink pt-8 pb-14 text-paper sm:pb-16 lg:pt-10 lg:pb-20">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="text-xs text-mist">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-paper">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/industries" className="transition-colors hover:text-paper">
                  Industries
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-paper">
                {industry.name}
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:mt-10 lg:grid-cols-[1.04fr_0.96fr] lg:gap-16">
            <div>
              <p className="hero-anim inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.14em] text-mist">
                <span className="size-1.5 rounded-full bg-cyan" aria-hidden="true" />
                Industry / {String(industry.sortOrder).padStart(2, '0')} · {industry.group}
              </p>
              <h1 className="display-sm hero-anim mt-6" style={{ animationDelay: '0.1s' }}>
                {industry.name}
              </h1>
              <p
                className="hero-anim mt-5 font-serif text-2xl leading-snug italic text-cyan"
                style={{ animationDelay: '0.15s' }}
              >
                {industry.tagline}
              </p>
              <p
                className="hero-anim mt-5 max-w-[56ch] text-base leading-relaxed text-mist sm:text-[17px]"
                style={{ animationDelay: '0.2s' }}
              >
                {industry.description}
              </p>

              <dl
                className="hero-anim mt-8 grid max-w-md grid-cols-3 gap-6 border-t border-line-dark pt-6"
                style={{ animationDelay: '0.25s' }}
              >
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-mist">Products</dt>
                  <dd className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-paper">{products.length}</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-mist">Deliverables</dt>
                  <dd className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-paper">
                    {industry.deliverables.length}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-mist">Group</dt>
                  <dd className="mt-1.5 text-lg font-semibold tracking-[-0.01em] text-paper">{industry.group}</dd>
                </div>
              </dl>
            </div>

            <div
              className="hero-anim w-full max-w-[560px] justify-self-start lg:justify-self-end"
              style={{ animationDelay: '0.2s' }}
            >
              <Image
                src={industry.image}
                alt={`${industry.name} brand collateral arranged on a tabletop`}
                width={1152}
                height={864}
                priority
                className="aspect-[4/3] w-full rounded-[6px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 text-ink sm:py-20 lg:py-24">
        <div className="wrap">
          <Reveal>
            <SectionHeading
              num="01"
              label="What we make"
              title={
                <>
                  Products for <em>{industryLabel}</em>
                </>
              }
              className="max-w-[820px]"
            />
            <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-slate">
              Add the pieces you need to your brief, then send it over. We will come back with specifications, options
              and a quote.
            </p>
          </Reveal>

          <div className="mt-10 sm:mt-12">
            <ProductBrowser industrySlug={industry.slug} industryName={industry.name} products={products} />
          </div>
        </div>
      </section>

      <section className="bg-aqua py-16 text-ink sm:py-20 lg:py-24">
        <div className="wrap grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              num="02"
              label="Typical deliverables"
              title={
                <>
                  What a {industryLabel} brief <em>usually needs.</em>
                </>
              }
            />
            <p className="mt-6 max-w-[46ch] text-base leading-relaxed text-slate">
              A starting list, not a limit. If it carries your brand, we can design it, print it and coordinate it.
            </p>
            <Link href={`/contact?sector=${industry.slug}`} className="text-link text-link-ink mt-8">
              Start a {industry.name} brief <span className="arrow" aria-hidden="true">↗</span>
            </Link>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="grid gap-x-8 sm:grid-cols-2">
              {industry.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-t border-ink/20 py-4 text-[15px] font-medium"
                >
                  <Check className="mt-0.5 size-4 shrink-0 text-ink" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-16 text-ink sm:py-20 lg:py-24">
        <div className="wrap">
          <Reveal>
            <SectionHeading
              num="03"
              label="Other sectors"
              title={
                <>
                  Not quite your <em>sector?</em>
                </>
              }
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {otherIndustries.map((other, index) => (
              <Reveal key={other.id} delay={index * 0.08} className="h-full">
                <Link
                  href={`/industries/${other.slug}`}
                  className="card-lift media-zoom group flex h-full flex-col overflow-hidden rounded-[6px] border border-line-light bg-white"
                >
                  <div className="overflow-hidden bg-muted">
                    <Image
                      src={other.image}
                      alt=""
                      width={1152}
                      height={720}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate">
                      {other.group}
                    </span>
                    <h3 className="mt-2.5 text-xl font-semibold leading-[1.2] tracking-[-0.02em]">{other.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate">{other.summary}</p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-ink">
                      Explore
                      <span
                        className="arrow inline-block transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      >
                        ↗
                      </span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Make your next idea visible"
        title={
          <>
            Have a {industryLabel} brief <em>in mind?</em>
          </>
        }
        body="Send it over. We will help shape the scope, confirm the specifications and coordinate what comes next."
      />
    </>
  )
}
