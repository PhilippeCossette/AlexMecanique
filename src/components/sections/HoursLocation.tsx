import { useEffect, useState } from 'react'
import { motion, type Variants } from 'motion/react'
import { MapPin, Navigation, Phone } from 'lucide-react'
import { site } from '~/data/site'
import { Container } from '~/components/ui/Section'
import { Reveal } from '~/components/ui/Reveal'
import { Wipe } from '~/components/ui/Wipe'
import { cn } from '~/components/ui/cn'
import { formatRange, getOpenStatus, type OpenStatus } from '~/lib/hours'
import { ease, slideRight, stagger } from '~/lib/motion'

const row: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
}
export function HoursLocation() {
  const { hours, contact } = site
  // Calculé côté client seulement (évite un décalage serveur/navigateur)
  const [status, setStatus] = useState<OpenStatus | null>(null)
  useEffect(() => {
    const update = () => setStatus(getOpenStatus(hours.days))
    update()
    const id = setInterval(update, 60_000)
    return () => clearInterval(id)
  }, [hours.days])

  const fullAddress = `${contact.address.street}, ${contact.address.city} (${contact.address.province}) ${contact.address.postalCode}`

  return (
    <section id="heures" className="relative overflow-hidden bg-ink-2 py-16 md:py-24">
      <Container className="relative max-w-7xl">
        {/* En-tête, comme « Simple, du début à la fin » */}
        <Reveal className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Wipe delay={0.1}>
              <h2 className="text-5xl font-bold leading-[1.25] md:text-7xl">{hours.title}</h2>
            </Wipe>
          </div>
          <div className="flex flex-wrap gap-3 md:mb-[0.8rem]">
            <a
              href={contact.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-md bg-white px-6 font-display font-semibold uppercase tracking-wider text-ink transition-colors hover:bg-brand hover:text-white"
            >
              <Navigation size={18} /> Itinéraire
            </a>
            <a
              href={contact.phoneHref}
              aria-label={`Appeler le ${contact.phone}`}
              className="inline-flex h-12 items-center gap-2 rounded-md border border-white/40 px-5 font-display font-semibold uppercase tracking-wider transition-colors hover:bg-white/10"
            >
              <Phone size={18} /> <span className="hidden sm:inline">{contact.phone}</span>
            </a>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 md:mt-16 lg:grid-cols-2">
          {/* Heures */}
          <Reveal className="rounded-3xl border border-line bg-ink p-6 md:p-8">
            <motion.ul
              className="divide-y divide-line"
              variants={stagger(0.06)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-80px' }}
            >
              {hours.days.map((d) => {
                const isToday = status?.today === d.day
                return (
                  <motion.li key={d.day} variants={row} className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
                    <span className={cn('flex items-center gap-3', isToday ? 'font-semibold text-white' : 'text-white/60')}>
                      {d.label}
                      {isToday && (
                        <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-ink">Aujourd'hui</span>
                      )}
                    </span>
                    <span className={cn('tabular-nums', d.open ? 'text-white' : 'text-white/55')}>{formatRange(d)}</span>
                  </motion.li>
                )
              })}
            </motion.ul>
            <div className="mt-6 space-y-2 border-t border-line pt-6 text-white/50">
              <p className="flex items-start gap-2">
                <MapPin size={18} className="mt-0.5 shrink-0 text-white" /> {fullAddress}
              </p>
              <p>{hours.note}</p>
            </div>
          </Reveal>

          {/* Carte (comme avant) */}
          <Reveal variants={slideRight} className="relative min-h-80 overflow-hidden rounded-3xl border border-line">
            <iframe
              title={`Carte : ${site.name}`}
              src={contact.mapsEmbed}
              className="absolute inset-0 h-full w-full grayscale invert-[0.92] hue-rotate-180"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
