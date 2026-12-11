import { useMemo } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { cn } from './cn'

type SparksProps = {
  count?: number
  className?: string
}

/**
 * Étincelles de soudure qui jaillissent d'un point (coin bas droit par défaut).
 * Positionne le conteneur avec `className` (ex. "right-10 bottom-10").
 */
export function Sparks({ count = 26, className }: SparksProps) {
  const reduce = useReducedMotion()

  // Valeurs pseudo-aléatoires stables (identiques serveur/client)
  const sparks = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => {
        const r = (n: number) => {
          const x = Math.sin(i * 999 + n * 77) * 10000
          return x - Math.floor(x)
        }
        const angle = -170 + r(1) * 140 // vers le haut-gauche
        const dist = 80 + r(2) * 220
        const rad = (angle * Math.PI) / 180
        return {
          x: Math.cos(rad) * dist,
          y: Math.sin(rad) * dist,
          delay: r(3) * 2.4,
          duration: 0.7 + r(4) * 0.9,
          size: 2 + r(5) * 3,
        }
      }),
    [count],
  )

  if (reduce) return null

  return (
    <div className={cn('pointer-events-none absolute h-0 w-0', className)} aria-hidden>
      {/* Lueur au point d'impact */}
      <motion.div
        className="absolute -left-16 -top-16 h-32 w-32 rounded-full bg-spark/40 blur-2xl"
        animate={{ opacity: [0.4, 0.9, 0.5, 1, 0.4], scale: [1, 1.15, 0.95, 1.1, 1] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
      />
      {sparks.map((s, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-gradient-to-r from-white to-spark shadow-[0_0_8px_2px] shadow-spark/70"
          style={{ width: s.size, height: s.size }}
          initial={{ x: 0, y: 0, opacity: 0 }}
          animate={{
            x: [0, s.x],
            y: [0, s.y, s.y + 60],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
            repeatDelay: 0.6,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  )
}
