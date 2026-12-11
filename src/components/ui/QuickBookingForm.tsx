import { useId, useState, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { CheckCircle2, ChevronDown, Loader2 } from 'lucide-react'
import { site } from '~/data/site'
import { sendAppointmentRequest } from '~/lib/contact'
import { cn } from './cn'

type Status = 'idle' | 'sending' | 'sent' | 'error'

const input =
  'h-12 w-full rounded-md border border-line bg-ink px-3 text-base sm:h-11 sm:text-sm text-white placeholder:text-white/55 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30'

/** Petit formulaire de rendez-vous. `bare` retire la carte (utilisé dans le panneau). */
export function QuickBookingForm({ id, className, bare }: { id?: string; className?: string; bare?: boolean }) {
  const f = site.quickForm
  const [status, setStatus] = useState<Status>('idle')
  const uid = useId()

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sending')
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    try {
      await sendAppointmentRequest({
        data: { name: d.name, phone: d.phone, vehicle: d.vehicle, service: d.service, message: d.message ?? '', website: d.website ?? '' },
      })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div
      id={id}
      className={cn(
        !bare && 'scroll-mt-28 rounded-card border border-line bg-ink-2/95 p-4 shadow-2xl shadow-black/50 backdrop-blur',
        className,
      )}
    >
      {/* Annonce pour les lecteurs d'écran (toujours présente pour être lue de façon fiable) */}
      <p className="sr-only" aria-live="polite">
        {status === 'sending' ? 'Envoi de la demande…' : status === 'sent' ? f.success : ''}
      </p>
      <AnimatePresence mode="wait">
        {status === 'sent' ? (
          <motion.div
            key="ok"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex min-h-40 flex-col items-center justify-center gap-3 text-center"
          >
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.1 }}>
              <CheckCircle2 size={44} className="text-brand" />
            </motion.span>
            <p>{f.success}</p>
          </motion.div>
        ) : (
          <motion.form key="form" exit={{ opacity: 0 }} onSubmit={onSubmit} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {!bare && <p className="sm:col-span-2 font-display text-sm font-semibold uppercase tracking-widest text-muted">{f.title}</p>}
            <Field label="Nom" required>
              <input id={`${uid}-name`} name="name" required placeholder="Nom *" autoComplete="name" className={input} />
            </Field>
            <Field label="Téléphone" required>
              <input
                id={`${uid}-phone`}
                name="phone"
                required
                type="tel"
                inputMode="tel"
                placeholder="Téléphone *"
                autoComplete="tel"
                pattern="(\D*\d){10}.*"
                title="Au moins 10 chiffres, ex. 819 555-1234"
                className={input}
              />
            </Field>
            <Field label="Véhicule">
              <input id={`${uid}-vehicle`} name="vehicle" placeholder={f.vehiclePlaceholder} className={input} />
            </Field>
            <Field label="Service">
              <span className="relative block">
                <select
                  id={`${uid}-service`}
                  name="service"
                  className={cn(input, 'cursor-pointer appearance-none pr-10')}
                  defaultValue={f.serviceOptions[0]}
                >
                  {f.serviceOptions.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
                <ChevronDown
                  size={18}
                  aria-hidden
                  className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-white/60"
                />
              </span>
            </Field>
            {/* Piège à robots : invisible pour les humains et les lecteurs d'écran */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            {status === 'error' && (
              <p role="alert" className="sm:col-span-2 rounded-md bg-brand/15 px-3 py-2 text-sm text-white">
                {f.error}{' '}
                <a href={site.contact.phoneHref} className="font-semibold underline">
                  {site.contact.phone}
                </a>
              </p>
            )}
            <motion.button
              type="submit"
              disabled={status === 'sending'}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="sm:col-span-2 inline-flex h-12 items-center sm:h-11 justify-center gap-2 rounded-md bg-brand font-display font-semibold uppercase tracking-wider transition-colors hover:bg-brand-dark disabled:opacity-60"
            >
              {status === 'sending' && <Loader2 size={18} className="animate-spin" />}
              {f.submit}
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}

/** Étiquette lisible par les lecteurs d'écran (le texte d'exemple sert d'étiquette visuelle). */
function Field({ label, required, children }: { label: string; required?: boolean; children: ReactNode }) {
  return (
    <label className="block">
      <span className="sr-only">
        {label}
        {required && ' (obligatoire)'}
      </span>
      {children}
    </label>
  )
}
