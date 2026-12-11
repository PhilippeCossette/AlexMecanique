import type { ReactNode } from 'react'
import { cn } from './cn'

type MediaProps = {
  src?: string
  alt: string
  className?: string
  /** Contenu affiché si pas de photo (décor, illustration...). */
  fallback?: ReactNode
  imgClassName?: string
  /** Image principale du haut de page : chargée tout de suite, en priorité. */
  priority?: boolean
}

/**
 * Remplit son parent avec une photo (object-cover).
 * Sans `src`, affiche un fond « atelier » + le `fallback`.
 */
export function Media({ src, alt, className, fallback, imgClassName, priority }: MediaProps) {
  return (
    <div className={cn('absolute inset-0 overflow-hidden bg-ink-3', className)}>
      {src ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          className={cn('h-full w-full object-cover', imgClassName)} />
      ) : (
        <>
          <div className="bg-radiator absolute inset-0 opacity-60" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgb(225_6_0/0.25),transparent_60%)]" />
          {fallback}
        </>
      )}
    </div>
  )
}
