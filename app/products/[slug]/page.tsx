import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CtaBand } from '@/components/cta-band'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { getIndustryById, getProductBySlug, getRelatedProducts } from '@/lib/queries'

export const dynamic = 'force-dynamic'

type Params = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) return { title: 'Product not found' }
  return { title: product.name, description: product.summary }
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) notFound()

  const industry = await getIndustryById(product.industryId)
  if (!industry) notFound()

  const related = await getRelatedProducts(industry.id, product.id)
  const enquiryHref = `/contact?sector=${encodeURIComponent(industry.slug)}&products=${encodeURIComponent(product.slug)}`

  const infoCards = [
    { label: 'Materials', value: product.materials },
    { label: 'Lead time', value: product.leadTime },
    { label: 'Minimum order', value: product.moq },
  ].filter((item): item is { label: string; value: string } => Boolean(item.value))

  return (
    <>
      <section className="bg-paper pt-8 pb-16 text-ink sm:pb-20 lg:pb-24">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="text-xs text-slate">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/industries" className="transition-colors hover:text-ink">
                  Industries
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={`/industries/${industry.slug}`} className="transition-colors hover:text-ink">
                  {industry.name}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">
                {product.name}
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid items-start gap-10 lg:mt-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div className="lg:sticky lg:top-32">
              <Image
                src={product.image}
                alt={`${product.name} — ${product.category} sample`}
                width={1152}
                height={864}
                priority
                className="aspect-[4/3] w-full rounded-[6px] object-cover"
              />
            </div>

            <div>
              <p className="eyebrow">
                <span className="num">{product.category}</span> / {industry.name}
              </p>
              <h1 className="display-sm mt-5">{product.name}</h1>
              <p className="mt-5 text-lg leading-relaxed text-slate">{product.summary}</p>
              <p className="mt-4 text-base leading-relaxed text-slate">{product.description}</p>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link href={enquiryHref} className="pill">
                  Enquire about this product <span className="arrow" aria-hidden="true">↗</span>
                </Link>
                <Link href={`/industries/${industry.slug}`} className="text-link text-link-ink">
                  All {industry.name} products <span className="arrow" aria-hidden="true">↗</span>
                </Link>
              </div>

              {product.specs.length > 0 && (
                <div className="mt-10">
                  <h2 className="eyebrow">Specifications</h2>
                  <dl className="mt-4">
                    {product.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex items-baseline justify-between gap-6 border-t border-line-light py-3.5 last:border-b"
                      >
                        <dt className="text-sm text-slate">{spec.label}</dt>
                        <dd className="text-right text-sm font-medium text-ink">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {infoCards.length > 0 && (
                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  {infoCards.map((item) => (
                    <div key={item.label} className="rounded-[6px] border border-line-light bg-white p-5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate">{item.label}</p>
                      <p className="mt-2 text-sm font-medium leading-snug text-ink">{item.value}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-aqua py-16 text-ink sm:py-20 lg:py-24">
          <div className="wrap">
            <Reveal>
              <SectionHeading
                num="01"
                label="Related products"
                title={
                  <>
                    More for <em>{industry.name.toLowerCase()}</em>
                  </>
                }
              />
            </Reveal>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item, index) => (
                <Reveal key={item.id} delay={index * 0.08} className="h-full">
                  <Link
                    href={`/products/${item.slug}`}
                    className="card-lift media-zoom group flex h-full flex-col overflow-hidden rounded-[6px] border border-line-light bg-white"
                  >
                    <div className="overflow-hidden bg-muted">
                      <Image
                        src={item.image}
                        alt=""
                        width={1152}
                        height={720}
                        className="aspect-[16/10] w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate">
                        {item.category}
                      </span>
                      <h3 className="mt-2.5 text-xl font-semibold leading-[1.2] tracking-[-0.02em]">{item.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate">{item.summary}</p>
                      <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-ink">
                        View details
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
      )}

      <CtaBand
        eyebrow="Make your next idea visible"
        title={
          <>
            Ready to put this <em>in your brief?</em>
          </>
        }
        body="Send the enquiry and we will confirm specifications, quantities, materials and a delivery timeline."
        href={enquiryHref}
        label="Enquire about this product"
      />
    </>
  )
}
