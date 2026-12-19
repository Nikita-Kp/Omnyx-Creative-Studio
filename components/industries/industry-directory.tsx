'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Search, X } from 'lucide-react'
import type { IndustryWithCount } from '@/lib/queries'

export function IndustryDirectory({ industries }: { industries: IndustryWithCount[] }) {
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState('All')

  const groups = useMemo(
    () => ['All', ...Array.from(new Set(industries.map((industry) => industry.group)))],
    [industries],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return industries.filter((industry) => {
      const matchesGroup = group === 'All' || industry.group === group
      const haystack = [industry.name, industry.summary, industry.tagline, industry.group, ...industry.deliverables]
      const matchesQuery = !q || haystack.some((text) => text.toLowerCase().includes(q))
      return matchesGroup && matchesQuery
    })
  }, [industries, query, group])

  const hasFilters = query.trim() !== '' || group !== 'All'

  function clearFilters() {
    setQuery('')
    setGroup('All')
  }

  return (
    <div>
      <div className="flex flex-col gap-5">
        <div className="relative max-w-md">
          <label htmlFor="sector-search" className="sr-only">
            Search sectors
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate"
            aria-hidden="true"
          />
          <input
            id="sector-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search sectors, products or needs"
            className="field-input field-input-icon"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-3 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-slate transition-colors hover:bg-muted hover:text-ink"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div
          className="no-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
          role="group"
          aria-label="Filter by sector group"
        >
          {groups.map((item) => (
            <button
              key={item}
              type="button"
              className="chip"
              aria-pressed={group === item}
              onClick={() => setGroup(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line-light pt-5">
        <p className="text-sm text-slate" aria-live="polite">
          Showing <span className="font-semibold text-ink">{filtered.length}</span> of {industries.length} sectors
        </p>
        {hasFilters && (
          <button type="button" onClick={clearFilters} className="text-link text-link-ink">
            Clear filters <span className="arrow" aria-hidden="true">↗</span>
          </button>
        )}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((industry, index) => (
            <Link
              key={industry.id}
              href={`/industries/${industry.slug}`}
              className="card-lift media-zoom group flex flex-col overflow-hidden rounded-[6px] border border-line-light bg-white"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                <Image
                  src={industry.image}
                  alt=""
                  width={1152}
                  height={720}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  className="size-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate">
                  <span>{industry.group}</span>
                  <span>{String(industry.sortOrder).padStart(2, '0')}</span>
                </div>
                <h3 className="mt-3 text-[22px] font-semibold leading-[1.2] tracking-[-0.02em]">{industry.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{industry.tagline}</p>
                <div className="mt-auto flex items-center justify-between gap-3 pt-6 text-sm font-semibold">
                  <span className="text-slate">
                    {industry.productCount} {industry.productCount === 1 ? 'product' : 'products'}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-ink">
                    Explore
                    <span
                      className="arrow inline-block transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-[6px] border border-dashed border-line-light bg-white/60 px-6 py-14 text-center">
          <p className="text-lg font-semibold">No sectors match that search.</p>
          <p className="mt-2 text-sm text-slate">Try a different word, or clear the filters to see all 16 sectors.</p>
          <button type="button" onClick={clearFilters} className="pill pill-dark mt-6">
            Clear filters
          </button>
        </div>
      )}
    </div>
  )
}
