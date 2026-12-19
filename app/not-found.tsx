import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="on-dark bg-ink py-24 text-paper sm:py-32">
      <div className="wrap">
        <p className="eyebrow">
          <span className="num">404</span> / Page not found
        </p>
        <h1 className="display-sm mt-6">
          This page isn&rsquo;t <em>on the press.</em>
        </h1>
        <p className="mt-6 max-w-[48ch] text-base leading-relaxed text-mist">
          The page you were looking for has moved or never existed. Try the industries directory, or start a project
          brief instead.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-6">
          <Link href="/" className="pill">
            Back to home <span className="arrow" aria-hidden="true">↗</span>
          </Link>
          <Link href="/industries" className="text-link text-link-paper">
            Explore industries <span className="arrow" aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
