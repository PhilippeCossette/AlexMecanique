import type { ReactNode } from 'react'
import { motion, type Variants } from 'motion/react'
import { fadeUp, stagger } from '~/lib/motion'

type RevealProps = {
  children: ReactNode
  className?: string
  variants?: Variants
  delay?: number
  as?: 'div' | 'li' | 'section' | 'article'
}

/** Fait apparaître son contenu quand il entre à l'écran. */
export function Reveal({ children, className, variants = fadeUp, delay = 0, as = 'div' }: RevealProps) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      transition={{ delay }}
    >
      {children}
    </Tag>
  )
}

/**
 * Parent qui fait apparaître ses enfants un après l'autre.
 * Les enfants doivent être des <RevealItem>.
 */
export function RevealGroup({
  children,
  className,
  gap = 0.1,
  as = 'div',
}: {
  children: ReactNode
  className?: string
  gap?: number
  as?: 'div' | 'ul'
}) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      variants={stagger(gap)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
    >
      {children}
    </Tag>
  )
}

export function RevealItem({
  children,
  className,
  variants = fadeUp,
  as = 'div',
}: {
  children: ReactNode
  className?: string
  variants?: Variants
  as?: 'div' | 'li'
}) {
  const Tag = motion[as]
  return (
    <Tag className={className} variants={variants}>
      {children}
    </Tag>
  )
}
