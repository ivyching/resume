import type { ReactNode } from 'react'
import { useReveal } from '../hooks/useReveal'

type SectionProps = {
  id: string
  eyebrow: string
  title: string
  description?: string
  children: ReactNode
  className?: string
}

/**
 * 各區塊共用的外框：一致的間距、標題排版與進場動畫
 */
export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className = ''
}: SectionProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>()

  return (
    <section id={id} className={`scroll-mt-24 py-20 sm:py-28 ${className}`}>
      <div
        ref={ref}
        className={`mx-auto w-full max-w-6xl px-5 sm:px-8 reveal ${isVisible ? 'reveal-visible' : ''}`}
      >
        <header className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-400">
            {eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          {description ? (
            <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
              {description}
            </p>
          ) : null}
        </header>

        <div className="mt-12">{children}</div>
      </div>
    </section>
  )
}
