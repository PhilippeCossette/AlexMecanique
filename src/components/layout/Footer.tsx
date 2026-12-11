import { MapPin, Phone } from 'lucide-react'
import { site } from '~/data/site'
import { Logo } from '~/components/ui/Logo'
import { Container } from '~/components/ui/Section'
import { FacebookIcon } from '~/components/ui/FacebookIcon'

/** Footer simple : logo + phrase à gauche, coordonnées à droite, puis le copyright. */
export function Footer() {
  const { contact, footer } = site
  const { address } = contact
  return (
    <footer className="bg-ink-2 pb-28 pt-12 md:pb-10">
      <Container className="flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <Logo size="lg" />
          <p className="mt-4 max-w-sm text-sm text-white/50">{footer.tagline}</p>
        </div>

        <div className="flex flex-col gap-3 text-sm text-white/70 md:items-end">
          <a href={contact.phoneHref} className="flex items-center gap-2 transition-colors hover:text-white">
            <Phone size={16} /> {contact.phone}
          </a>
          <a
            href={contact.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 transition-colors hover:text-white"
          >
            <MapPin size={16} /> {address.street}, {address.city} ({address.province}) {address.postalCode}
          </a>
          {contact.facebook && (
            <a
              href={contact.facebook}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 transition-colors hover:text-white"
            >
              <FacebookIcon /> Facebook
            </a>
          )}
        </div>
      </Container>

      <Container className="mt-10 flex max-w-7xl flex-col justify-between gap-2 border-t border-line pt-6 text-xs text-white/55 md:flex-row">
        <span>
          © {new Date().getFullYear()} {site.name} · {site.partner}
        </span>
        <span>Trois-Rivières, Québec · Site par Philippe</span>
      </Container>
    </footer>
  )
}
