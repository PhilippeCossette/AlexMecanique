import { useState, type CSSProperties } from 'react'
import { ChevronRight, Pause, Play, Quote } from 'lucide-react'
import { site, type Review } from '~/data/site'
import { Container, Section } from '~/components/ui/Section'
import { Reveal } from '~/components/ui/Reveal'
import { Stars } from '~/components/ui/Stars'
import { cn } from '~/components/ui/cn'

/**
 * Avis Google en carrousel qui défile tout seul (pause au survol).
 * Inspiration : cartes « What They're Saying » + bandeau d'avis défilant.
 * 2 rangées qui défilent en sens inverse.
 */
export function Reviews() {
  const { reviews, google } = site
  const items = reviews.items
  const [paused, setPaused] = useState(false)
  // 2 rangées en sens inverse. Avec peu d'avis, la 2e rangée reprend la liste à l'envers.
  const rows =
    items.length >= 8
      ? [items.filter((_, i) => i % 2 === 0), items.filter((_, i) => i % 2 === 1)]
      : [items, [...items].reverse()]

  return (
    <Section id="avis" className="overflow-hidden">
      <Container className="max-w-7xl">
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <span className="rounded-full border border-line bg-ink-2 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
            {reviews.eyebrow}
          </span>
          <h2 className="mt-5 text-4xl font-bold leading-[1.25] md:text-5xl">
            {reviews.title}
            <span className="block text-white/45">{reviews.titleMuted}</span>
          </h2>

          <a
            href={site.contact.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="group mt-6 flex items-center gap-3 text-sm text-muted transition-colors hover:text-white"
          >
            <Stars rating={google.rating} size={16} />
            <span>
              <strong className="text-white">{google.rating.toLocaleString('fr-CA')}</strong> · {google.reviewCount} avis sur Google
            </span>
            <ChevronRight size={15} strokeWidth={2.25} className="-ml-1.5 transition-transform group-hover:translate-x-0.5" />
          </a>
        </Reveal>
      </Container>

      <div className="mt-12 flex flex-col gap-5 md:mt-16" data-paused={paused || undefined}>
        {rows.map((row, i) => (
          <Marquee key={i} items={row} reverse={i === 1} />
        ))}
      </div>

      {/* Pause du défilement (accessibilité : contenu en mouvement) */}
      <Container className="mt-6 flex max-w-7xl justify-center">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-white/70 transition-colors hover:border-white/30 hover:text-white"
        >
          {paused ? <Play size={14} aria-hidden /> : <Pause size={14} aria-hidden />}
          {paused ? 'Reprendre le défilement' : 'Mettre en pause'}
        </button>
      </Container>
    </Section>
  )
}

/** Rangée qui défile en boucle. Le contenu est répété pour remplir l'écran, puis dupliqué pour la boucle. */
function Marquee({ items, reverse }: { items: Review[]; reverse?: boolean }) {
  // Au moins ~8 cartes par moitié pour couvrir les grands écrans
  const reps = Math.max(1, Math.ceil(8 / items.length))
  const half = Array.from({ length: reps }, () => items).flat()
  const style = { '--marquee-duration': `${half.length * 10}s` } as CSSProperties

  return (
    <div
      className="marquee relative [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
    >
      <div className="marquee-track flex w-max gap-5" data-reverse={reverse || undefined} style={style}>
        {[...half, ...half].map((r, i) => (
          <ReviewCard key={i} review={r} hidden={i >= half.length} />
        ))}
      </div>
    </div>
  )
}

function ReviewCard({ review, hidden }: { review: Review; hidden?: boolean }) {
  const initials = review.author
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <figure
      aria-hidden={hidden || undefined}
      className={cn('relative flex w-[300px] shrink-0 flex-col rounded-2xl border border-line bg-ink-2 p-6 md:w-[360px]')}
    >
      <div className="flex items-start justify-between">
        <Stars rating={review.rating} size={16} />
        <Quote aria-hidden size={28} className="-mt-1 fill-white/10 text-transparent" />
      </div>
      <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-white/80">{review.text}</blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ink-3 text-sm font-semibold text-white ring-1 ring-line">
          {initials}
        </span>
        <span className="flex flex-col">
          <span className="text-sm font-semibold">{review.author}</span>
          <span className="text-xs text-muted">Avis Google</span>
        </span>
      </figcaption>
    </figure>
  )
}
