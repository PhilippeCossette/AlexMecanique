import { ArrowUpRight, Wrench } from 'lucide-react'
import { motion } from 'motion/react'
import { site } from '~/data/site'
import { Container } from '~/components/ui/Section'
import { Reveal, RevealGroup, RevealItem } from '~/components/ui/Reveal'
import { Wipe } from '~/components/ui/Wipe'
import { AnimatedNumber } from '~/components/ui/AnimatedNumber'
import { ease } from '~/lib/motion'

/** Position des 3 photos en éventail (carte avis), et leur position au survol. */
const fan = [
  { rest: { x: -70, rotate: -10, y: 10 }, hover: { x: -96, rotate: -14, y: 6 } },
  { rest: { x: 0, rotate: 2, y: -4 }, hover: { x: 0, rotate: 0, y: -12 } },
  { rest: { x: 70, rotate: 12, y: 10 }, hover: { x: 96, rotate: 16, y: 6 } },
]

/** « Pourquoi nous choisir » : énoncé, 3 cartes en bento, puis les chiffres. */
export function WhyChoose() {
  const { whyChoose: w, google, services } = site

  // Uniquement des chiffres déjà présents dans les données du site
  const stats = [
    { value: google.rating, decimals: 1, suffix: '', label: 'note Google' },
    { value: google.reviewCount, decimals: 0, suffix: '+', label: 'avis Google' },
    { value: services.items.length, decimals: 0, suffix: '', label: 'services offerts' },
    { value: 2, decimals: 0, suffix: '', label: 'expertises sous un toit' },
  ]

  return (
    <section id="pourquoi" className="bg-ink py-16 md:py-24">
      <Container className="max-w-7xl">
        {/* Titre + énoncé */}
        <Reveal className="grid gap-6 lg:grid-cols-[1fr_1.6fr] lg:gap-12">
          <Wipe delay={0.1}>
            <h2 className="text-4xl font-bold leading-[1.25] md:text-6xl">{w.title}</h2>
          </Wipe>
          <p className="text-2xl font-medium leading-snug text-white md:text-3xl">
            {w.statement} <span className="text-white/45">{w.statementMuted}</span>
          </p>
        </Reveal>

        {/* Bento */}
        <RevealGroup className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2 lg:grid-cols-3" gap={0.12}>
          {/* 1. Le pitch */}
          <RevealItem>
            <div className="flex h-full min-h-80 flex-col rounded-3xl border border-line bg-ink-2 p-6 md:p-7">
              <span className="flex size-11 items-center justify-center rounded-full border border-white/20">
                <Wrench size={20} />
              </span>
              <p className="mt-auto pt-10 text-white/80">{w.pitch}</p>
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/60">
                {w.perks.map((p) => (
                  <li key={p.label} className="flex items-center gap-1.5">
                    <p.icon size={16} /> {p.label}
                  </li>
                ))}
              </ul>
              <a href="#rendez-vous" className="group mt-6 flex w-fit items-center gap-1">
                <span className="inline-flex h-11 items-center rounded-full bg-white px-6 text-sm font-semibold text-ink">
                  {site.headerCta}
                </span>
                <span className="flex size-11 items-center justify-center rounded-full bg-white text-ink transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={18} strokeWidth={2.25} />
                </span>
              </a>
            </div>
          </RevealItem>

          {/* 2. Radiateurs M.R, en photo */}
          <RevealItem>
            <div className="group relative h-full min-h-80 overflow-hidden rounded-3xl border border-line bg-ink-3">
              <img
                src={w.radiator.image}
                alt="Réparation de radiateur"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/10 to-black/60" />
              <h3 className="absolute left-6 top-5 text-3xl font-bold md:left-7 md:top-6">{w.radiator.title}</h3>
              <div className="absolute bottom-5 left-6 flex flex-wrap gap-2 md:left-7">
                {w.radiator.tags.map((t) => (
                  <span key={t} className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </RevealItem>

          {/* 3. Photos en éventail + lien vers les avis */}
          <RevealItem className="md:col-span-2 lg:col-span-1">
            <motion.a
              href="#avis"
              initial="rest"
              whileHover="hover"
              animate="rest"
              className="flex h-full min-h-80 flex-col rounded-3xl border border-line bg-ink-2 p-6 md:p-7"
            >
              <div className="relative flex flex-1 items-center justify-center py-6">
                {w.reviews.images.map((src, i) => (
                  <motion.div
                    key={src}
                    variants={{ rest: fan[i].rest, hover: fan[i].hover }}
                    transition={{ duration: 0.5, ease }}
                    className="absolute aspect-4/5 w-24 overflow-hidden rounded-xl border-2 border-white/90 shadow-xl shadow-black/50 md:w-28"
                    style={{ zIndex: i === 1 ? 2 : 1 }}
                  >
                    <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </motion.div>
                ))}
              </div>
              <div className="flex items-end justify-between gap-4">
                <p className="text-white/80">{w.reviews.text}</p>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/20">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </motion.a>
          </RevealItem>
        </RevealGroup>

        {/* Les chiffres */}
        <RevealGroup className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-y-10 text-center md:mt-20 md:grid-cols-4" gap={0.1}>
          {stats.map((s) => (
            <RevealItem key={s.label}>
              <AnimatedNumber
                value={s.value}
                decimals={s.decimals}
                suffix={s.suffix}
                className="block font-display text-5xl font-bold md:text-6xl"
              />
              <span className="mt-2 block text-sm text-white/50">{s.label}</span>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  )
}
