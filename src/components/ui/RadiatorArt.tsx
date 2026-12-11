import { motion } from 'motion/react'
import { cn } from './cn'

/**
 * Illustration de radiateur en CSS (rappel des visuels d'Alex).
 * Sert de décor tant qu'il n'y a pas de vraie photo.
 * Positionné en absolu : place-le avec className (ex. "right-10 top-10 h-64 w-72").
 */
export function RadiatorArt({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: -4 }}
      animate={{ opacity: 1, y: 0, rotate: -4 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn('absolute', className)}
      aria-hidden
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative h-full w-full"
      >
        {/* Cadre métallique */}
        <div className="absolute inset-0 rounded-md bg-gradient-to-br from-zinc-300 via-zinc-500 to-zinc-700 p-2.5 shadow-2xl shadow-black/60">
          {/* Réservoirs haut/bas */}
          <div className="absolute inset-x-2.5 top-2.5 h-5 rounded-sm bg-gradient-to-b from-zinc-200 to-zinc-500" />
          <div className="absolute inset-x-2.5 bottom-2.5 h-5 rounded-sm bg-gradient-to-t from-zinc-200 to-zinc-500" />
          {/* Ailettes */}
          <div className="absolute inset-x-4 bottom-8 top-8 overflow-hidden rounded-sm bg-zinc-800">
            <div className="h-full w-full bg-[repeating-linear-gradient(90deg,rgb(212_212_216/0.85)_0_1.5px,rgb(39_39_42)_1.5px_5px)]" />
            <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent_0_9px,rgb(0_0_0/0.35)_9px_10px)]" />
            {/* Reflet qui balaie */}
            <motion.div
              className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
              animate={{ x: ['-120%', '320%'] }}
              transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 2, ease: 'easeInOut' }}
            />
          </div>
          {/* Bouchon */}
          <div className="absolute -top-3 right-8 h-4 w-6 rounded-t-md bg-zinc-400" />
        </div>
      </motion.div>
    </motion.div>
  )
}
