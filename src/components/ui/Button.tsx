import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { motion } from 'motion/react'
import { cn } from './cn'

type Variant = 'primary' | 'outline' | 'ghost' | 'light'
type Size = 'sm' | 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-display uppercase tracking-wider font-semibold transition-colors disabled:opacity-60 disabled:pointer-events-none'

const variants: Record<Variant, string> = {
  primary: 'bg-brand text-white hover:bg-brand-dark',
  outline: 'border border-white/25 text-white hover:border-brand hover:text-brand bg-transparent',
  ghost: 'text-white hover:text-brand',
  light: 'bg-white text-ink hover:bg-ink hover:text-white',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-6 text-base',
  lg: 'h-14 px-8 text-lg',
}

type CommonProps = {
  variant?: Variant
  size?: Size
  icon?: ReactNode
  className?: string
  children: ReactNode
}

type AsLink = CommonProps & { href: string } & Omit<ComponentPropsWithoutRef<'a'>, keyof CommonProps | 'href'>
type AsButton = CommonProps & { href?: undefined } & Omit<ComponentPropsWithoutRef<'button'>, keyof CommonProps>

/**
 * Bouton réutilisable. Donne un `href` pour obtenir un lien <a>.
 * <Button href="tel:..." icon={<Phone />}>Appeler</Button>
 */
export function Button(props: AsLink | AsButton) {
  const { variant = 'primary', size = 'md', icon, className, children } = props
  const classes = cn(base, variants[variant], sizes[size], className)
  const motionProps = { whileHover: { y: -2 }, whileTap: { scale: 0.97 } }

  if (props.href !== undefined) {
    const { variant: _v, size: _s, icon: _i, className: _c, children: _ch, href, ...rest } = props
    return (
      <motion.a href={href} className={classes} {...motionProps} {...(rest as object)}>
        {icon}
        {children}
      </motion.a>
    )
  }

  const { variant: _v, size: _s, icon: _i, className: _c, children: _ch, ...rest } = props
  return (
    <motion.button className={classes} {...motionProps} {...(rest as object)}>
      {icon}
      {children}
    </motion.button>
  )
}
