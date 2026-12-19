import Image from 'next/image'
import Link from 'next/link'

export function HomeHero() {
  return (
    <section className="bg-ink pt-12 pb-0 text-paper sm:pt-16 lg:pt-20">
      <div className="wrap">
        <div className="grid items-center gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:gap-16">
          <div>
            <p
              className="hero-anim inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.14em] text-mist"
              style={{ animationDelay: '0.05s' }}
            >
              <span className="size-1.5 rounded-full bg-cyan" aria-hidden="true" />
              Creative services · Branding · Print
            </p>
            <h1 className="display hero-anim mt-6" style={{ animationDelay: '0.15s' }}>
              <span className="block">Ideas made</span>
              <span className="block">
                <em>visible.</em>
              </span>
            </h1>
            <p
              className="hero-anim mt-7 max-w-[50ch] text-[17px] leading-relaxed text-mist"
              style={{ animationDelay: '0.25s' }}
            >
              OMNYX brings design, branding, print and production coordination together—helping businesses create a
              consistent identity across every touchpoint.
            </p>
            <div className="hero-anim mt-9 flex flex-wrap items-center gap-7" style={{ animationDelay: '0.35s' }}>
              <Link href="/contact" className="pill">
                Start a project <span className="arrow" aria-hidden="true">↗</span>
              </Link>
              <Link href="/services" className="text-link text-link-down text-link-paper">
                Explore services <span className="arrow" aria-hidden="true">↓</span>
              </Link>
            </div>
          </div>

          <div
            className="hero-anim relative w-full max-w-[550px] justify-self-start lg:justify-self-end"
            style={{ animationDelay: '0.3s' }}
          >
            <Image
              src="/images/pages/home-hero.webp"
              alt="Print samples, brochures and kraft packaging arranged on a softly lit tabletop"
              width={550}
              height={490}
              priority
              className="aspect-[550/490] w-full rounded-[6px] object-cover"
            />
            <div className="absolute bottom-3 left-3 w-[190px] rotate-[-5deg] rounded-[4px] border border-paper/20 bg-ink px-4 py-4 shadow-[0_22px_44px_rgba(0,0,0,0.32)] sm:-left-[34px] sm:bottom-[34px] sm:w-[248px] sm:px-6 sm:pt-[22px] sm:pb-6">
              <Image
                src="/images/omnyx-logo.png"
                alt="OMNYX"
                width={977}
                height={595}
                quality={100}
                sizes="120px"
                className="h-12 w-auto"
              />
              <p className="mt-4 text-[22px] font-bold leading-[1.1] tracking-[-0.025em] text-paper sm:text-[28px]">
                <span className="block">Brand it.</span>
                <span className="block">Design it.</span>
                <span className="block">
                  <em className="font-serif font-medium italic text-cyan">Make it.</em>
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line-dark pt-5 pb-6 sm:mt-16 lg:mt-[72px]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-mist">
            Think clearly. Create consistently.
          </p>
          <Link href="/services" className="text-link text-link-down text-link-paper">
            Discover OMNYX <span className="arrow" aria-hidden="true">↓</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
