import { CtaBand } from '@/components/cta-band'
import { BrandStrip } from '@/components/home/brand-strip'
import { HomeHero } from '@/components/home/hero'
import { IndustriesPreview } from '@/components/home/industries-preview'
import { ProcessSection } from '@/components/home/process-section'
import { ServicesPreview } from '@/components/home/services-preview'
import { Touchpoints } from '@/components/home/touchpoints'
import { WhyOmnyx } from '@/components/home/why-omnyx'
import { getFeaturedIndustries } from '@/lib/queries'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const featuredIndustries = await getFeaturedIndustries()

  return (
    <>
      <HomeHero />
      <BrandStrip />
      <ServicesPreview />
      <Touchpoints />
      <IndustriesPreview industries={featuredIndustries} />
      <WhyOmnyx />
      <ProcessSection />
      <CtaBand
        eyebrow="Make your next idea visible"
        title={
          <>
            Let&rsquo;s make something <em>together.</em>
          </>
        }
        body="Bring the brief. We'll help shape the creative and coordinate what comes next."
      />
    </>
  )
}
