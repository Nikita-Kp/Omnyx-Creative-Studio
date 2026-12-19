import Link from 'next/link'
import { Check } from 'lucide-react'
import { SERVICES } from '@/lib/content'
import { Reveal } from '@/components/reveal'
import { ServiceIconGlyph } from '@/components/service-icon'

export function ServiceGrid() {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {SERVICES.map((service, index) => (
        <Reveal key={service.slug} delay={(index % 3) * 0.06} className="h-full">
          <article
            id={service.slug}
            className="card-lift flex h-full scroll-mt-32 flex-col rounded-[6px] border border-line-light bg-white p-7"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex size-11 items-center justify-center rounded-[4px] bg-ink text-cyan">
                <ServiceIconGlyph name={service.icon} className="size-5" />
              </span>
              <span className="text-xs font-semibold tracking-[0.14em] text-slate">{service.index} /</span>
            </div>

            <h3 className="mt-6 text-[22px] font-semibold leading-[1.2] tracking-[-0.02em] text-balance">
              {service.title}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-slate">{service.copy}</p>

            <ul className="mt-5 flex flex-col gap-2.5 border-t border-line-light pt-5">
              {service.includes.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-snug text-ink">
                  <Check className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <Link
              href={`/contact?service=${service.slug}`}
              className="text-link text-link-ink mt-auto pt-7"
            >
              Discuss this service <span className="arrow" aria-hidden="true">↗</span>
            </Link>
          </article>
        </Reveal>
      ))}
    </div>
  )
}
