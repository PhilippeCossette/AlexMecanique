import { cn } from './cn'

/** Étoile à 5 pointes bien pointues (coins nets, pas arrondis). */
const STAR_POINTS = Array.from({ length: 10 }, (_, i) => {
  const r = i % 2 === 0 ? 11.5 : 4.6 // rayon extérieur / intérieur
  const a = (i * Math.PI) / 5 - Math.PI / 2
  return `${(12 + r * Math.cos(a)).toFixed(2)},${(12.6 + r * Math.sin(a)).toFixed(2)}`
}).join(' ')

/** Étoiles de note (arrondies à l'étoile la plus proche). */
export function Stars({ rating, size = 18, className }: { rating: number; size?: number; className?: string }) {
  return (
    <div className={cn('flex items-center gap-0.5', className)} role="img" aria-label={`${rating} sur 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          aria-hidden
          className={i < Math.round(rating) ? 'text-spark' : 'text-white/20'}
        >
          <polygon points={STAR_POINTS} fill="currentColor" strokeLinejoin="miter" />
        </svg>
      ))}
    </div>
  )
}
