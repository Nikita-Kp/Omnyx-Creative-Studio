import Link from 'next/link'
import type { Industry } from '@/lib/db/schema'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

export function IndustriesPreview({ industries }: { industries: Industry[] }) {
  return (
    <section className="bg-paper py-16 text-ink sm:py-20 lg:py-24" id="industries">
      <div className="wrap">
        <Reveal>
          <SectionHeading num="03" label="Who we create for" title={<>Different businesses. <em>Shared ambition.</em></>} />
        </Reveal>

        <div className="mt-10 grid sm:mt-12 lg:mt-[60px] lg:grid-cols-2 lg:gap-x-16">
          {industries.map((industry, index) => (
            <Reveal key={industry.id} delay={(index % 2) * 0.08}>
              <Link
                href={`/industries/${industry.slug}`}
                className={`group grid grid-cols-[36px_1fr_auto] items-start gap-4 border-t border-line-light pt-7 pb-[34px] transition-[padding] duration-300 hover:pl-2 ${
                  index === industries.length - 1 ? 'border-b' : ''
                } ${index >= industries.length - 2 ? 'lg:border-b' : ''}`}
              >
                <span className="pt-2 text-[11px] font-semibold tracking-[0.12em] text-slate">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>
                  <span className="block text-[clamp(22px,2vw,27px)] font-semibold leading-[1.15] tracking-[-0.025em]">
                    {industry.name}
                  </span>
                  <span className="mt-2 block text-sm leading-[1.55] text-slate">{industry.summary}</span>
                </span>
                <span
                  className="pt-1 text-xl leading-none text-ink transition-transform duration-200 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[15px] text-slate">Find your sector</p>
          <Link href="/industries" className="text-link text-link-ink">
            Explore all 16 <span className="arrow" aria-hidden="true">↗</span>
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
