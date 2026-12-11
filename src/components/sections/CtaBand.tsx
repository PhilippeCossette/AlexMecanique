import { Phone } from 'lucide-react'
import { site } from '~/data/site'
import { Container } from '~/components/ui/Section'
import { Reveal } from '~/components/ui/Reveal'
import { Wipe } from '~/components/ui/Wipe'

/** Carte d'appel à l'action, centrée, avant le footer. */
export function CtaBand() {
  const { ctaBand, contact } = site
  return (
    <section className="bg-ink-2 pb-16 md:pb-24">
      <Container className="max-w-7xl">
        <Reveal className="relative flex flex-col items-center overflow-hidden rounded-3xl border border-line bg-ink px-6 py-16 text-center md:px-12 md:py-24">
          {/* Photo de fond + voile sombre pour la lisibilité */}
          <img src="/images/CTA.avif" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div aria-hidden className="absolute inset-0 bg-black/65" />

          <Wipe delay={0.1} className="relative">
            <h2 className="text-4xl font-bold leading-[1.25] md:text-6xl">
              {ctaBand.title} <span className="text-brand">{ctaBand.titleAccent}</span>
            </h2>
          </Wipe>

          <p className="relative mt-4 max-w-md text-white/70">{ctaBand.subtitle}</p>

          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="#rendez-vous"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 font-display font-semibold uppercase tracking-wider text-ink transition-colors hover:bg-brand hover:text-white"
            >
              {ctaBand.cta}
            </a>
            <a
              href={contact.phoneHref}
              aria-label={`Appeler le ${contact.phone}`}
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 px-5 font-display font-semibold uppercase tracking-wider transition-colors hover:bg-white/10"
            >
              <Phone size={18} /> <span className="hidden sm:inline">{contact.phone}</span>
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
