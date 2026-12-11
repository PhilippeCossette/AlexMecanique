import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll } from 'motion/react'
import { CalendarCheck, Menu, Phone, X } from 'lucide-react'
import { site } from '~/data/site'
import { Logo } from '~/components/ui/Logo'
import { Button } from '~/components/ui/Button'
import { cn } from '~/components/ui/cn'
import { useActiveSection } from '~/lib/useActiveSection'

const sectionIds = site.nav.map((n) => n.href.replace('#', ''))

/** Barre du haut pleine largeur : logo | menu centré | bouton rendez-vous. */
export function Header() {
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const active = useActiveSection(sectionIds)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/95 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 md:px-8">
        <Logo />

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Navigation principale">
          {site.nav.map((item) => {
            const isActive = active === item.href.replace('#', '')
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'relative py-2 text-sm font-medium transition-colors',
                  isActive ? 'text-white' : 'text-white/65 hover:text-white',
                )}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-0.5 left-0 h-0.5 w-full bg-brand"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
              </a>
            )
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={site.contact.phoneHref} className="hidden items-center gap-2 text-sm text-muted hover:text-white xl:flex">
            <Phone size={16} className="text-brand" />
            {site.contact.phone}
          </a>
          <Button href="#rendez-vous" size="sm" icon={<CalendarCheck size={16} />}>
            {site.headerCta}
          </Button>
        </div>

        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-white lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Barre de progression de lecture */}
      <motion.div className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-brand" style={{ scaleX: scrollYProgress }} />

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'calc(100dvh - 4rem)', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-ink lg:hidden"
            aria-label="Navigation mobile"
          >
            <div className="flex flex-col gap-1 px-5 pt-4">
              {site.nav.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i + 0.1 }}
                  className="border-b border-line py-4 font-display text-3xl uppercase tracking-wide"
                >
                  {item.label}
                </motion.a>
              ))}
              <Button href={site.contact.phoneHref} size="lg" className="mt-6" icon={<Phone size={20} />}>
                {site.contact.phone}
              </Button>
              <p className="mt-6 text-center text-xs text-white/55">Site par Philippe</p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
