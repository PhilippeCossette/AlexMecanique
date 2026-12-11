import { Phone } from 'lucide-react'
import { site } from '~/data/site'
import { cn } from '~/components/ui/cn'
import { Container } from '~/components/ui/Section'
import { Reveal, RevealGroup, RevealItem } from '~/components/ui/Reveal'
import { Wipe } from '~/components/ui/Wipe'

/**
 * Tons des panneaux : dégradé blanc → rouge → rouge très foncé,
 * pour lire les étapes comme une progression.
 */
const tones = [
  { panel: 'bg-white text-ink', number: 'text-ink', text: 'text-ink/60', rule: 'border-ink/15' },
  { panel: 'bg-brand text-white', number: 'text-white', text: 'text-white', rule: 'border-white/25' },
  { panel: 'bg-[#6e0300] text-white', number: 'text-white', text: 'text-white/70', rule: 'border-white/15' },
]

/** Bord supérieur avec un onglet incliné (comme un dossier). */
const tabClip =
  '[clip-path:polygon(0_1.25rem,0.9rem_0,42%_0,calc(42%+1.25rem)_1.25rem,100%_1.25rem,100%_100%,0_100%)]'

/** « Comment ça fonctionne » : 3 panneaux collés en dégradé sur fond sombre. */
export function Process() {
  const { process, contact } = site
  return (
    <section id="fonctionnement" className="relative overflow-hidden bg-ink py-16 md:py-24">
      <Container className="relative max-w-7xl">
        <Reveal className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Wipe delay={0.1}>
              <h2 className="max-w-xl text-5xl font-bold leading-[1.25] md:text-7xl">{process.title}</h2>
            </Wipe>
          </div>
          <div className="flex flex-wrap gap-3 md:mb-[0.8rem]">
            <a
              href="#rendez-vous"
              className="inline-flex h-12 items-center gap-2 rounded-md bg-white px-6 font-display font-semibold uppercase tracking-wider text-ink transition-colors hover:bg-ink hover:text-white"
            >
              {site.headerCta}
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

        <RevealGroup className="mt-12 grid md:mt-16 md:grid-cols-3" gap={0.15}>
          {process.steps.map((step, i) => {
            const t = tones[i % tones.length]
            return (
              <RevealItem key={step.title} className={cn('relative -mt-5 first:mt-0 md:mt-0', ['z-0', 'z-10', 'z-20'][i])}>
                <article
                  className={cn(
                    'flex h-full flex-col px-6 pb-12 pt-10 shadow-[0_-10px_30px_-12px_rgba(0,0,0,0.35)] md:px-8 md:pb-10 md:pt-12',
                    tabClip,
                    t.panel,
                    i === 0 && 'rounded-bl-3xl max-md:rounded-bl-none',
                    i === process.steps.length - 1 && 'rounded-br-3xl max-md:rounded-b-3xl',
                  )}
                >
                  {/* Gros chiffre : se dévoile du haut vers le bas, entier à la fin */}
                  <Wipe delay={0.2 + i * 0.15}>
                    <span aria-hidden className={cn('title block text-[6.5rem] font-bold leading-[0.95] tracking-tight md:text-[8rem]', t.number)}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </Wipe>

                  <Wipe delay={0.4 + i * 0.15} className="mt-5">
                    <h3 className="text-2xl font-bold md:min-h-[2lh] md:text-[1.7rem]">{step.title}</h3>
                  </Wipe>
                  <div className={cn('mt-4 border-t', t.rule)} />
                  <Wipe delay={0.55 + i * 0.15} className="mt-4">
                    <p className={cn('leading-relaxed', t.text)}>{step.description}</p>
                  </Wipe>
                </article>
              </RevealItem>
            )
          })}
        </RevealGroup>
      </Container>
    </section>
  )
}
