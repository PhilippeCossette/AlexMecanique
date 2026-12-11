/// <reference types="vite/client" />
import type { ReactNode } from 'react'
import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import appCss from '~/styles.css?url'
import { site } from '~/data/site'
import { absolute, jsonLd } from '~/lib/seo'

export const Route = createRootRoute({
  head: () => {
    const pageUrl = absolute('/')
    const image = absolute(site.seo.ogImage)
    return {
      meta: [
        { charSet: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { title: site.seo.title },
        { name: 'description', content: site.seo.description },
        { name: 'robots', content: 'index, follow, max-image-preview:large' },
        { name: 'theme-color', content: '#0e0e0f' },
        // Référencement local
        { name: 'geo.region', content: 'CA-QC' },
        { name: 'geo.placename', content: 'Trois-Rivières' },
        // Aperçus de partage (Facebook, iMessage, LinkedIn, X…)
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: site.name },
        { property: 'og:title', content: site.seo.title },
        { property: 'og:description', content: site.seo.description },
        { property: 'og:locale', content: 'fr_CA' },
        ...(pageUrl ? [{ property: 'og:url', content: pageUrl }] : []),
        ...(image ? [{ property: 'og:image', content: image }, { property: 'og:image:alt', content: `${site.name}, garage à Trois-Rivières` }] : []),
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: site.seo.title },
        { name: 'twitter:description', content: site.seo.description },
        ...(image ? [{ name: 'twitter:image', content: image }] : []),
        // Données structurées pour Google, Bing et les assistants IA
        { 'script:ld+json': jsonLd() },
      ],
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap',
      },
      { rel: 'stylesheet', href: appCss },
      // Photo du haut de page : téléchargée tout de suite (vitesse = meilleur classement)
      { rel: 'preload', as: 'image', href: site.images.hero, fetchPriority: 'high' },
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
      ...(pageUrl ? [{ rel: 'canonical', href: pageUrl }] : []),
    ],
    }
  },
  shellComponent: RootDocument,
  component: () => <Outlet />,
})

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="fr-CA">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
