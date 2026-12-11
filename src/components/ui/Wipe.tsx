import type { ReactNode } from 'react'
import { motion, useReducedMotion, type Variants } from 'motion/react'

/**
 * Texte révélé par un masque qui descend du haut vers le bas
 * quand il entre à l'écran.
 */
export function Wipe({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  // Hérite de « hidden / show » du parent (Reveal / RevealGroup).
  return (
    <motion.div className={className} variants={wipe} custom={delay}>
      {children}
    </motion.div>
  )
}

const wipe: Variants = {
  hidden: { clipPath: 'inset(0 0 100% 0)', y: -8 },
  show: (delay: number) => ({
    clipPath: 'inset(0 0 0% 0)',
    y: 0,
    transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] },
  }),
}
