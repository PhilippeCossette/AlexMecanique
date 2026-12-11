import { ArrowUpRight } from 'lucide-react'
import { site, type Service } from '~/data/site'
import { Container, Section } from '~/components/ui/Section'
import { Reveal, RevealGroup, RevealItem } from '~/components/ui/Reveal'
import { cn } from '~/components/ui/cn'

/**
 * Services — inspiration Luxura (en-tête centré avec pastille, cartes à panneau photo,
 * texte deux tons) + Premier Limo (étiquette blanche, flèche ronde, colonne du milieu décalée).
 * Photo d'une carte : ajouter `image: '/images/freins.jpg'` au service dans site.ts.
 */
export function Services() {
  const { services } = site

  return (
    <Section id="services">
      <Container className="max-w-7xl">
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <span className="rounded-full border border-line bg-ink-2 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
            {services.eyebrow}
          </span>
          <h2 className="mt-5 text-4xl font-bold leading-[1.25] md:text-5xl">{services.title}</h2>
          <p className="mt-4 text-lg text-muted">{services.subtitle}</p>
        </Reveal>

        <RevealGroup className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 md:mt-16 lg:grid-cols-3 lg:pb-12" gap={0.08}>
          {services.items.map((s, i) => (
            <RevealItem key={s.title}>
              {/* Colonne du milieu décalée (sur un div interne : l'animation utilise déjà transform) */}
              <div className={cn('h-full', i % 3 === 1 && 'lg:translate-y-12')}>
                <ServiceCard service={s} />
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  )
}

/** Carte : panneau photo arrondi dans une carte, texte deux tons, pied avec flèche. */
function ServiceCard({ service }: { service: Service }) {
  const { icon: Icon, title, description, image, highlight } = service
  return (
    <a
      href="#rendez-vous"
      className={cn(
        'group flex h-full flex-col rounded-3xl border border-line p-3 transition-colors hover:border-white/15',
        // Même couleur que le fond ; les spécialités un peu plus claires
        highlight ? 'bg-ink-3' : 'bg-ink',
      )}
    >
      {/* Panneau photo */}
      <div className={cn('relative aspect-16/11 overflow-hidden rounded-2xl', highlight ? 'bg-ink-2' : 'bg-ink-3')}>
        {image ? (
          <img
            src={image}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          // Décor tant qu'il n'y a pas de photo
          <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
            <div className="bg-radiator absolute inset-0 opacity-30" />
            <Icon
              aria-hidden
              strokeWidth={1.4}
              className="absolute left-1/2 top-[55%] size-20 -translate-x-1/2 -translate-y-1/2 text-white/30 transition-colors duration-500 group-hover:text-white/60"
            />
          </div>
        )}

        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink">{title}</span>
          {highlight && (
            <span className="rounded-full border border-white/40 bg-black/30 px-3 py-1 text-xs font-semibold text-white backdrop-blur">Spécialité</span>
          )}
        </div>
      </div>

      {/* Texte deux tons */}
      <p className="flex-1 px-3 pt-5 text-lg font-medium leading-snug tracking-tight md:text-xl">
        {title}. <span className="text-white/55">{description}</span>
      </p>

      {/* Pied */}
      <div className="mt-6 flex items-center justify-between border-t border-line px-3 pt-3">
        <span className="text-sm text-muted transition-colors group-hover:text-white">Prendre rendez-vous</span>
        <span className="flex size-9 items-center justify-center rounded-full bg-white text-ink transition-transform duration-300 group-hover:rotate-45">
          <ArrowUpRight size={17} strokeWidth={2.25} />
        </span>
      </div>
    </a>
  )
}
