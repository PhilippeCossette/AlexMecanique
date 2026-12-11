// Génère public/robots.txt, public/sitemap.xml et public/llms.txt à partir de src/data/site.ts.
// Lancé automatiquement avant chaque build (voir « build » dans package.json).
import { writeFileSync, rmSync } from 'node:fs'
import { createServer } from 'vite'

const server = await createServer({
  configFile: false,
  logLevel: 'error',
  // Cache séparé : ne jamais toucher au cache du serveur de dev (node_modules/.vite)
  cacheDir: 'node_modules/.vite-seo',
  optimizeDeps: { noDiscovery: true, include: [] },
  resolve: { tsconfigPaths: true },
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
})
try {
  const { seoFiles } = await server.ssrLoadModule('/src/lib/seo.ts')
  const files = seoFiles()
  for (const name of ['robots.txt', 'sitemap.xml', 'llms.txt']) {
    const path = new URL(`../public/${name}`, import.meta.url)
    if (files[name]) {
      writeFileSync(path, files[name].body)
      console.log(`✓ public/${name}`)
    } else {
      rmSync(path, { force: true })
      console.log(`– public/${name} ignoré (ajoutez « url » dans site.ts)`)
    }
  }
} finally {
  await server.close()
}
