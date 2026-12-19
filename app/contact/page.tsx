import type { Metadata } from 'next'
import Image from 'next/image'
import { EnquiryForm } from '@/components/contact/enquiry-form'
import { PageHero } from '@/components/page-hero'
import { SERVICES } from '@/lib/content'
import { getIndustries, getProductsBySlugs } from '@/lib/queries'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Start a project with OMNYX. Share your sector, budget, timeline and the pieces you need — we reply with next steps, a scope and a clear quote.',
}

type SearchParams = Promise<{
  sector?: string | string[]
  products?: string | string[]
  service?: string | string[]
}>

const NEXT_STEPS = [
  {
    title: 'We read your brief',
    copy: 'Within one business day, a real person reviews what you sent and flags anything we need to clarify.',
  },
  {
    title: 'A short call',
    copy: 'We align on scope, quantities, timeline and budget — fifteen minutes is usually enough.',
  },
  {
    title: 'A written quote',
    copy: 'Scope, specifications and delivery, in writing, before any work starts.',
  },
]

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value
}

export default async function ContactPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams
  const industries = await getIndustries()

  const sectorParam = firstValue(params.sector)
  const defaultSector = industries.some((industry) => industry.slug === sectorParam) ? (sectorParam as string) : ''

  const productSlugs = (firstValue(params.products) ?? '')
    .split(',')
    .map((slug) => slug.trim())
    .filter(Boolean)
    .slice(0, 20)

  const productRows = productSlugs.length > 0 ? await getProductsBySlugs(productSlugs) : []
  const defaultProducts = productRows.map((product) => ({ slug: product.slug, name: product.name }))

  const service = SERVICES.find((item) => item.slug === firstValue(params.service))
  const defaultDetails = service ? `I'd like to discuss: ${service.title}.\n\n` : ''

  return (
    <>
      <PageHero
        eyebrow="Contact / Start a project"
        title={
          <>
            Tell us what you&rsquo;re <em>making visible.</em>
          </>
        }
        body="Share a few details and we'll come back with next steps, a scope and a clear quote."
      />

      <section className="bg-paper py-16 text-ink sm:py-20 lg:py-24">
        <div className="wrap grid items-start gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <div className="flex flex-col gap-8">
            <figure>
              <Image
                src="/images/pages/contact-side.webp"
                alt="Close-up of stacked print and material samples with a thin cyan paper accent"
                width={577}
                height={455}
                className="aspect-[577/455] w-full rounded-[6px] object-cover"
              />
              <figcaption className="mt-3.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate">
                Material study / Print &amp; paper samples
              </figcaption>
            </figure>

            <div>
              <h2 className="eyebrow">What happens next</h2>
              <ol className="mt-4">
                {NEXT_STEPS.map((step, index) => (
                  <li
                    key={step.title}
                    className="grid grid-cols-[36px_1fr] gap-3 border-t border-line-light py-4 last:border-b"
                  >
                    <span className="pt-0.5 text-xs font-semibold tracking-[0.12em] text-slate">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="text-[15px] font-semibold tracking-[-0.01em]">{step.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate">{step.copy}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-[6px] border border-line-light bg-white p-6">
              <p className="eyebrow">Prefer email?</p>
              <a href="mailto:hello@omnyx.studio" className="text-link text-link-ink mt-3">
                hello@omnyx.studio <span className="arrow" aria-hidden="true">↗</span>
              </a>
              <p className="mt-3 text-sm leading-relaxed text-slate">
                Send a brief, a reference or a rough idea — whichever is easier.
              </p>
            </div>

            <div className="rounded-[6px] border border-line-light bg-aqua p-6">
              <p className="eyebrow">
                <span className="num">Note</span> / A saved enquiry
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate">
                Your brief is stored securely and reviewed by our team. It is not a confirmed project booking until we
                confirm scope and quote in writing.
              </p>
            </div>
          </div>

          <EnquiryForm
            industries={industries.map((industry) => ({ slug: industry.slug, name: industry.name }))}
            defaultSector={defaultSector}
            defaultProducts={defaultProducts}
            defaultDetails={defaultDetails}
          />
        </div>
      </section>
    </>
  )
}
