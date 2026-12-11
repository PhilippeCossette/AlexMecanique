import { site } from '~/data/site'
import { formatRange } from '~/lib/hours'

/**
 * SEO, référencement local et IA : tout est généré à partir de site.ts.
 * - jsonLd()   : données structurées schema.org (Google, Bing, assistants IA)
 * - seoFiles() : robots.txt, sitemap.xml et llms.txt (servis à la racine du site)
 */

/** Adresse absolue, si l'URL du site est connue. */
export function absolute(path: string) {
  return site.url ? `${site.url}${path}` : undefined
}

/** Facebook seulement si c'est une vraie page (pas le lien générique). */
const facebookPage = /facebook\.com\/[^/?#]+/.test(site.contact.facebook) ? site.contact.facebook : undefined

const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

/** Regroupe les jours qui ont les mêmes heures (format schema.org). */
function openingHours() {
  const groups = new Map<string, string[]>()
  for (const d of site.hours.days) {
    if (!d.open || !d.close) continue
    const key = `${d.open}-${d.close}`
    groups.set(key, [...(groups.get(key) ?? []), `https://schema.org/${dayNames[d.day]}`])
  }
  return [...groups].map(([key, days]) => {
    const [opens, closes] = key.split('-')
    return { '@type': 'OpeningHoursSpecification', dayOfWeek: days, opens, closes }
  })
}

/** Garage (AutoRepair) : nom, adresse, téléphone, heures, services, zone desservie. */
export function jsonLd() {
  const { contact, services, seo } = site
  const { address } = contact
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    ...(site.url && { '@id': `${site.url}/#garage`, url: `${site.url}/` }),
    name: site.name,
    alternateName: site.partner,
    description: seo.description,
    telephone: '+1-819-378-2031',
    ...(contact.email && { email: contact.email }),
    ...(absolute(seo.ogImage) && { image: absolute(seo.ogImage) }),
    address: {
      '@type': 'PostalAddress',
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.province,
      postalCode: address.postalCode,
      addressCountry: 'CA',
    },
    areaServed: { '@type': 'City', name: 'Trois-Rivières' },
    hasMap: contact.mapsUrl,
    knowsLanguage: 'fr-CA',
    openingHoursSpecification: openingHours(),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services',
      itemListElement: services.items.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.title, description: s.description },
      })),
    },
    ...(facebookPage && { sameAs: [facebookPage] }),
  }
}

/** Fichiers texte servis à la racine : /robots.txt, /sitemap.xml, /llms.txt */
export function seoFiles(): Record<string, { type: string; body: string }> {
  const { contact, services, hours, about, whyChoose } = site
  const { address } = contact
  const fullAddress = `${address.street}, ${address.city} (${address.province}) ${address.postalCode}`

  const robots = [
    '# Tous les moteurs de recherche et assistants IA sont les bienvenus.',
    'User-agent: *',
    'Allow: /',
    ...(site.url ? ['', `Sitemap: ${site.url}/sitemap.xml`] : []),
    '',
  ].join('\n')

  const files: Record<string, { type: string; body: string }> = {
    'robots.txt': { type: 'text/plain; charset=utf-8', body: robots },
    'llms.txt': {
      type: 'text/plain; charset=utf-8',
      body: [
        `# ${site.name} · ${site.partner}`,
        '',
        `> ${site.seo.description}`,
        '',
        `${whyChoose.statement} ${whyChoose.statementMuted}`,
        '',
        about.paragraphs.join(' '),
        '',
        '## Coordonnées',
        '',
        `- Adresse : ${fullAddress}`,
        `- Téléphone : ${contact.phone}`,
        ...(contact.email ? [`- Courriel : ${contact.email}`] : []),
        `- Carte : ${contact.mapsUrl}`,
        ...(site.url ? [`- Site : ${site.url}/`] : []),
        '- Rendez-vous : par téléphone ou avec le formulaire du site',
        '',
        '## Heures d’ouverture',
        '',
        ...hours.days.map((d) => `- ${d.label} : ${formatRange(d)}`),
        '',
        hours.note,
        '',
        '## Services',
        '',
        ...services.items.map((s) => `- ${s.title} : ${s.description}`),
        '',
        `Clientèle : ${services.subtitle}`,
        '',
      ].join('\n'),
    },
  }

  if (site.url) {
    files['sitemap.xml'] = {
      type: 'application/xml; charset=utf-8',
      body: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${site.url}/</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>
</urlset>
`,
    }
  }
  return files
}
