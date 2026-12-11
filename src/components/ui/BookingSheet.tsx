import { Fragment, useEffect, useRef, useState, type PointerEvent } from 'react'
import { AnimatePresence, motion, useDragControls, useMotionValueEvent, useScroll } from 'motion/react'
import { CalendarCheck, Phone, X } from 'lucide-react'
import { site } from '~/data/site'
import { BOOKING_HASH, closeBooking, openBooking, useBookingOpen } from '~/lib/booking'
import { QuickBookingForm } from './QuickBookingForm'

/**
 * Panneau de rendez-vous qui glisse du bas + bouton flottant en bas à droite.
 * Tout lien vers « #rendez-vous » sur la page ouvre le panneau.
 */
export function BookingSheet() {
  const isOpen = useBookingOpen()
  const panelRef = useRef<HTMLDivElement>(null)
  const dragControls = useDragControls()
  const startDrag = (e: PointerEvent) => dragControls.start(e)

  // Les liens #rendez-vous (header, bande CTA, barre mobile…) ouvrent le panneau
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.('a')
      if (a && a.getAttribute('href') === BOOKING_HASH) {
        e.preventDefault()
        openBooking()
      }
    }
    document.addEventListener('click', onClick)
    if (window.location.hash === BOOKING_HASH) openBooking()
    return () => document.removeEventListener('click', onClick)
  }, [])

  // Échap pour fermer + on bloque le défilement de la page
  useEffect(() => {
    if (!isOpen) return
    // On retient l'élément qui a ouvert le panneau pour y revenir à la fermeture
    const opener = document.activeElement as HTMLElement | null
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return closeBooking()
      // Garde le focus clavier dans le panneau (Tab / Maj+Tab)
      if (e.key !== 'Tab' || !panelRef.current) return
      const focusables = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([type="hidden"]):not([tabindex="-1"]), select, textarea',
      )
      if (!focusables.length) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const t = setTimeout(() => panelRef.current?.querySelector<HTMLInputElement>('input')?.focus(), 350)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
      clearTimeout(t)
      // Retour du focus sur le bouton qui a ouvert le panneau (le bouton flottant réapparaît après la fermeture)
      setTimeout(() => {
        const target = opener?.isConnected ? opener : document.querySelector<HTMLElement>('[data-booking-fab]')
        target?.focus()
      }, 60)
    }
  }, [isOpen])

  return (
    <>
      <BookingFab hidden={isOpen} />

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeBooking}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              key="sheet"
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="booking-title"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              drag="y"
              dragControls={dragControls}
              dragListener={false}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.6 }}
              onDragEnd={(_, info) => {
                if (info.offset.y > 120 || info.velocity.y > 600) closeBooking()
              }}
              className="fixed inset-x-0 bottom-0 z-50 mx-auto max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-t-2xl border border-b-0 border-line bg-ink-2 px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-20px_60px_-10px_rgba(0,0,0,0.7)]"
            >
              <div onPointerDown={startDrag} className="-mx-5 -mt-3 cursor-grab touch-none px-5 pt-3 active:cursor-grabbing">
                <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-white/20" />
              </div>

              <div onPointerDown={startDrag} className="mb-5 flex touch-none items-start justify-between gap-4">
                <div>
                  <h2 id="booking-title" className="text-[1.35rem] font-bold leading-tight sm:text-2xl">
                    {/* Les mots avec trait d'union (« rendez-vous ») ne sont jamais coupés */}
                    {site.quickForm.title.split(' ').map((w, i) => (
                      <Fragment key={i}>
                        {i > 0 && ' '}
                        <span className="whitespace-nowrap">{w}</span>
                      </Fragment>
                    ))}
                  </h2>
                  <p className="mt-1 text-sm text-muted">On vous rappelle pour confirmer l'heure.</p>
                </div>
                <button
                  type="button"
                  onClick={closeBooking}
                  aria-label="Fermer"
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-white/5 text-muted transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>

              <QuickBookingForm bare />

              <a
                href={site.contact.phoneHref}
                className="mt-4 flex items-center justify-center gap-2 text-sm text-muted transition-colors hover:text-white"
              >
                <Phone size={14} /> Ou appelez-nous directement
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

/** Bouton flottant en bas à droite. */
function BookingFab({ hidden }: { hidden: boolean }) {
  // Sur cellulaire, on remonte le bouton quand la barre d'appel est affichée
  const [raised, setRaised] = useState(false)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => setRaised(y > 500))

  return (
    <AnimatePresence>
      {!hidden && (
        <motion.button
          type="button"
          onClick={openBooking}
          data-booking-fab
          aria-label={site.headerCta}
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 400, damping: 28 }}
          className={`group fixed right-5 z-40 flex h-14 items-center gap-0 overflow-hidden rounded-full bg-brand pl-4 pr-4 text-white ring-1 ring-white/15 transition-[bottom] duration-300 md:bottom-6 md:right-6 ${
            raised ? 'bottom-[5.5rem]' : 'bottom-5'
          }`}
        >
          <CalendarCheck size={22} className="relative shrink-0" />
          <span className="relative max-w-0 overflow-hidden whitespace-nowrap font-display text-sm font-semibold uppercase tracking-wider opacity-0 transition-all duration-300 group-hover:ml-2.5 group-hover:max-w-56 group-hover:opacity-100 group-focus-visible:ml-2.5 group-focus-visible:max-w-56 group-focus-visible:opacity-100">
            {site.headerCta}
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  )
}
