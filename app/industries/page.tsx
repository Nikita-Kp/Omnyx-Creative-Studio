import type { Metadata } from 'next'
import { CtaBand } from '@/components/cta-band'
import { IndustryDirectory } from '@/components/industries/industry-directory'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { getIndustriesWithCounts } from '@/lib/queries'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Industries',
  description:
    'Sixteen sectors, one studio. Explore the products and services OMNYX designs, prints and coordinates for hospitals, schools, cafés, hotels, corporate teams, retail brands and more.',
}

export default async function IndustriesPage() {
  const industries = await getIndustriesWithCounts()

  return (
    <>
      <PageHero
        eyebrow="Industries / 16 sectors"
        title={
          <>
            Different businesses. <em>Shared ambition.</em>
          </>
        }
        body="Every sector has its own language — a menu, a prospectus, a patient form, a site hoarding. Explore what we make for yours, and pick the pieces that fit your brief."
        image={{
          src: '/images/pages/industries-hero.webp',
          alt: 'Assorted brand collateral — brochure, kraft box, folded apparel, menu card and poster — arranged on a tabletop',
        }}
      />

      <section className="bg-paper py-16 text-ink sm:py-20 lg:py-24">
        <div className="wrap">
          <Reveal>
            <SectionHeading
              num="01"
              label="Find your sector"
              title={
                <>
                  Where do you <em>fit?</em>
                </>
              }
              className="max-w-[760px]"
            />
            <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-slate">
              Search by sector, product or need — or filter by group. Each sector page lists the products we make for
              it, with specifications, materials and lead times.
            </p>
          </Reveal>

          <div className="mt-10 sm:mt-12">
            <IndustryDirectory industries={industries} />
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Not sure where you fit?"
        title={
          <>
            Tell us what you do. <em>We&rsquo;ll find the fit.</em>
          </>
        }
        body="If your sector is not listed, it does not mean we cannot help. Send the brief and we will tell you honestly."
      />
    </>
  )
}
