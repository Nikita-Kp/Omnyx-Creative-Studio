'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Check, Plus } from 'lucide-react'
import type { Product } from '@/lib/db/schema'

type ProductBrowserProps = {
  industrySlug: string
  industryName: string
  products: Product[]
}

export function ProductBrowser({ industrySlug, industryName, products }: ProductBrowserProps) {
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(products.map((product) => product.category)))],
    [products],
  )
  const [category, setCategory] = useState('All')
  const [selected, setSelected] = useState<string[]>([])

  const visible = category === 'All' ? products : products.filter((product) => product.category === category)
  const selectedProducts = products.filter((product) => selected.includes(product.slug))

  function toggle(slug: string) {
    setSelected((prev) => (prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]))
  }

  const enquiryHref = `/contact?sector=${encodeURIComponent(industrySlug)}${
    selected.length > 0 ? `&products=${encodeURIComponent(selected.join(','))}` : ''
  }`

  return (
    <div className={selected.length > 0 ? 'pb-28' : undefined}>
      <div
        className="no-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
        role="group"
        aria-label="Filter products by category"
      >
        {categories.map((item) => {
          const count = item === 'All' ? products.length : products.filter((p) => p.category === item).length
          return (
            <button
              key={item}
              type="button"
              className="chip"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
              <span className="count">{count}</span>
            </button>
          )
        })}
      </div>

      <p className="mt-6 text-sm text-slate" aria-live="polite">
        Showing <span className="font-semibold text-ink">{visible.length}</span> of {products.length} products for{' '}
        {industryName}
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((product) => {
          const isSelected = selected.includes(product.slug)
          return (
            <article
              key={product.id}
              className="card-lift flex flex-col overflow-hidden rounded-[6px] border border-line-light bg-white"
            >
              <Link
                href={`/products/${product.slug}`}
                className="media-zoom block overflow-hidden bg-muted"
                tabIndex={-1}
                aria-hidden="true"
              >
                <Image
                  src={product.image}
                  alt=""
                  width={1152}
                  height={720}
                  className="aspect-[16/10] w-full object-cover"
                />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate">
                  {product.category}
                </span>
                <h3 className="mt-2.5 text-xl font-semibold leading-[1.2] tracking-[-0.02em]">
                  <Link href={`/products/${product.slug}`} className="transition-colors hover:text-slate">
                    {product.name}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{product.summary}</p>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
                  <Link href={`/products/${product.slug}`} className="text-link text-link-ink">
                    View details <span className="arrow" aria-hidden="true">↗</span>
                  </Link>
                  <button
                    type="button"
                    className="chip"
                    aria-pressed={isSelected}
                    onClick={() => toggle(product.slug)}
                  >
                    {isSelected ? (
                      <Check className="size-3.5" aria-hidden="true" />
                    ) : (
                      <Plus className="size-3.5" aria-hidden="true" />
                    )}
                    {isSelected ? 'In your brief' : 'Add to brief'}
                  </button>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      {selected.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 px-4 pb-4 sm:pb-6">
          <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-4 rounded-[6px] bg-ink px-5 py-4 text-paper shadow-[0_18px_40px_rgba(0,0,0,0.35)] sm:px-6">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cyan">
                {selected.length} {selected.length === 1 ? 'item' : 'items'} in your brief
              </p>
              <p className="mt-1 truncate text-sm text-mist">
                {selectedProducts.map((product) => product.name).join(' · ')}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setSelected([])}
                className="text-sm font-medium text-mist transition-colors hover:text-paper"
              >
                Clear
              </button>
              <Link href={enquiryHref} className="pill">
                Prepare enquiry <span className="arrow" aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
