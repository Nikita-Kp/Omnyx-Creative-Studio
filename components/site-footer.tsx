import Image from 'next/image'
import Link from 'next/link'
import { Wordmark } from './site-nav'

const FOOTER_LINKS = [
  { href: '/services', label: 'Services' },
  { href: '/industries', label: 'Industries' },
  { href: '/#process', label: 'Our process' },
  { href: '/contact', label: 'Contact' },
]

export function SiteFooter() {
  return (
    <footer className="bg-ink pt-14 text-paper sm:pt-16 lg:pt-[72px]">
      <div className="wrap">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div>
            <Wordmark className="h-20 lg:h-24" />
            <p className="mt-3 text-sm text-mist">Creative services · Branding · Print solutions</p>
          </div>
          <nav className="flex flex-wrap items-center gap-x-[30px] gap-y-3 pt-1 text-sm font-medium text-mist" aria-label="Footer">
            {FOOTER_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="transition-colors hover:text-cyan">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-10 border-t border-line-dark sm:mt-12 lg:mt-14" />

        <div className="overflow-hidden py-10 sm:py-14 lg:py-[72px]" aria-hidden="true">
          <Image
            src="/images/omnyx-wordmark.png"
            alt=""
            width={977}
            height={247}
            quality={100}
            sizes="(min-width: 1024px) 760px, 100vw"
            className="h-auto w-full max-w-[760px] select-none opacity-[0.08]"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line-dark py-6 text-xs text-mist">
          <p>© 2026 OMNYX. All rights reserved.</p>
          <p className="text-paper">Ideas made visible.</p>
        </div>
      </div>
    </footer>
  )
}
