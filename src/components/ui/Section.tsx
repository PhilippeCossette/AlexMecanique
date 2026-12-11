import type { ReactNode } from 'react'
import { cn } from './cn'

type SectionProps = {
  id?: string
  className?: string
  /** Fond : 'ink' (noir), 'ink-2' (charbon), 'grid' (charbon + grille) */
  tone?: 'ink' | 'ink-2' | 'grid'
  children: ReactNode
}

const tones = {
  ink: 'bg-ink',
  'ink-2': 'bg-ink-2',
  grid: 'bg-ink-2 bg-grid',
}

/** Bloc de page avec espacement vertical standard. */
export function Section({ id, className, tone = 'ink', children }: SectionProps) {
  return (
    <section id={id} className={cn('relative py-16 md:py-24', tones[tone], className)}>
      {children}
    </section>
  )
}

/** Largeur max + marges horizontales. */
export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-6xl px-5 md:px-8', className)}>{children}</div>
}
