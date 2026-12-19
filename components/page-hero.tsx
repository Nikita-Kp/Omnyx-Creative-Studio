import Image from 'next/image'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type PageHeroProps = {
  eyebrow: string
  title: ReactNode
  body?: string
  image?: { src: string; alt: string }
  children?: ReactNode
  className?: string
}

export function PageHero({ eyebrow, title, body, image, children, className }: PageHeroProps) {
  return (
    <section className={cn('on-dark bg-ink pt-12 pb-14 text-paper sm:pt-16 sm:pb-16 lg:pt-20 lg:pb-20', className)}>
      <div className="wrap">
        <div className={cn('grid items-center gap-10 lg:gap-16', image && 'lg:grid-cols-[1.04fr_0.96fr]')}>
          <div>
            <p className="hero-anim inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.14em] text-mist">
              <span className="size-1.5 rounded-full bg-cyan" aria-hidden="true" />
              {eyebrow}
            </p>
            <h1 className="display-sm hero-anim mt-6" style={{ animationDelay: '0.1s' }}>
              {title}
            </h1>
            {body && (
              <p
                className="hero-anim mt-6 max-w-[54ch] text-base leading-relaxed text-mist sm:text-[17px]"
                style={{ animationDelay: '0.2s' }}
              >
                {body}
              </p>
            )}
            {children && (
              <div className="hero-anim mt-8 flex flex-wrap items-center gap-6" style={{ animationDelay: '0.3s' }}>
                {children}
              </div>
            )}
          </div>

          {image && (
            <div className="hero-anim w-full max-w-[560px] justify-self-start lg:justify-self-end" style={{ animationDelay: '0.25s' }}>
              <Image
                src={image.src}
                alt={image.alt}
                width={672}
                height={430}
                priority
                className="aspect-[672/430] w-full rounded-[6px] object-cover"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
