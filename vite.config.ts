import { defineConfig, type Plugin } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { nitro } from 'nitro/vite'

/**
 * Sert /robots.txt, /sitemap.xml et /llms.txt, générés à partir de src/data/site.ts
 * (voir src/lib/seo.ts). En dev : servis à la volée. Au build : écrits dans le dossier public.
 */
function seoFiles(): Plugin {
  // Chargé via le serveur Vite pour résoudre l'alias « ~/ » et le TypeScript
  const load = async (ssrLoad: (id: string) => Promise<Record<string, unknown>>) =>
    ((await ssrLoad('/src/lib/seo.ts')).seoFiles as () => Record<string, { type: string; body: string }>)()

  return {
    name: 'alex:seo-files',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const name = req.url?.split('?')[0].slice(1) ?? ''
        if (!['robots.txt', 'sitemap.xml', 'llms.txt'].includes(name)) return next()
        try {
          const file = (await load((id) => server.ssrLoadModule(id)))[name]
          if (!file) return next()
          res.setHeader('Content-Type', file.type)
          res.end(file.body)
        } catch (e) {
          next(e)
        }
      })
    },
  }
}

export default defineConfig({
  server: { port: 3000 },
  resolve: { tsconfigPaths: true },
  // nitro() : compile le serveur (formulaire Resend, SSR) en Vercel Functions.
  // Le preset « vercel » est appliqué automatiquement pendant un build sur Vercel.
  plugins: [seoFiles(), tailwindcss(), tanstackStart(), nitro(), viteReact()],
})
