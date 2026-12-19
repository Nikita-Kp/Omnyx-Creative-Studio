import { Fragment } from 'react'

const PHRASES = ['Design with intent', 'Print with purpose', 'Brands that connect', 'Ideas made visible']

export function BrandStrip() {
  return (
    <section className="flex min-h-16 items-center bg-cyan text-ink" aria-label="Brand principles">
      <div className="wrap grid grid-cols-1 gap-x-6 gap-y-2.5 py-3.5 sm:grid-cols-2 lg:flex lg:items-center lg:justify-between lg:gap-4">
        {PHRASES.map((phrase, index) => (
          <Fragment key={phrase}>
            {index > 0 && <span className="hidden size-1 rounded-full bg-ink/55 lg:block" aria-hidden="true" />}
            <span className="text-xs font-bold whitespace-nowrap uppercase tracking-[0.08em]">{phrase}</span>
          </Fragment>
        ))}
      </div>
    </section>
  )
}
