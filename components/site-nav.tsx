'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS } from '@/lib/content'
import { cn } from '@/lib/utils'

function isActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  if (href.startsWith('/#')) return false
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label="OMNYX home" className={cn('inline-flex h-14 shrink-0 items-center lg:h-[76px]', className)}>
      <Image
        src="/images/omnyx-logo.png"
        alt=""
        width={977}
        height={595}
        quality={100}
        priority
        sizes="(min-width: 1024px) 130px, 100px"
        className="h-full w-auto"
      />
    </Link>
  )
}

export function SiteNav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-line-dark bg-ink">
      <div className="wrap flex h-[84px] items-center justify-between gap-6 lg:h-[112px]">
        <Wordmark />

        <nav className="hidden items-center gap-[34px] text-sm font-medium text-paper/70 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const active = isActive(pathname, link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={cn('transition-colors hover:text-paper', active && 'text-cyan')}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <Link href="/contact" className="pill">
              Start a project <span className="arrow" aria-hidden="true">↗</span>
            </Link>
          </div>
          <button
            type="button"
            className="icon-btn inline-flex size-11 items-center justify-center rounded-full border border-line-dark text-paper lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-line-dark bg-ink lg:hidden">
          <nav className="wrap flex flex-col py-3" aria-label="Mobile">
            {NAV_LINKS.map((link) => {
              const active = isActive(pathname, link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'border-b border-line-dark py-4 text-base font-medium text-paper/80 transition-colors last:border-b-0 hover:text-paper',
                    active && 'text-cyan',
                  )}
                >
                  {link.label}
                </Link>
              )
            })}
            <Link href="/contact" onClick={() => setOpen(false)} className="pill mt-5 mb-3 self-start">
              Start a project <span className="arrow" aria-hidden="true">↗</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
