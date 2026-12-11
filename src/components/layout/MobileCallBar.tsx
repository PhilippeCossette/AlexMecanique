import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { CalendarCheck, Phone } from 'lucide-react'
import { site } from '~/data/site'

/** Barre d'appel collée en bas sur cellulaire, apparaît après le hero. */
export function MobileCallBar() {
  const [visible, setVisible] = useState(false)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => setVisible(y > 500))

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          aria-label="Actions rapides"
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-line bg-ink/95 p-3 backdrop-blur-md md:hidden"
        >
          <a
            href={site.contact.phoneHref}
            className="flex h-12 items-center justify-center gap-2 rounded-md bg-brand font-display font-semibold uppercase tracking-wider"
          >
            <Phone size={18} /> Appeler
          </a>
          <a
            href="#rendez-vous"
            className="flex h-12 items-center justify-center gap-2 rounded-md border border-white/25 font-display font-semibold uppercase tracking-wider"
          >
            <CalendarCheck size={18} /> Rendez-vous
          </a>
        </motion.nav>
      )}
    </AnimatePresence>
  )
}
