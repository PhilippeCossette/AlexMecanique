# Alex Mécanique — site web

TanStack Start + React 19 + Tailwind v4 + Motion. Tout en français.

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run preview
```

## Où changer quoi

| Je veux changer…                         | Fichier                                  |
| ---------------------------------------- | ---------------------------------------- |
| Textes, services, avis, heures, téléphone | `src/data/site.ts`                       |
| Couleurs et polices                      | `src/styles.css` (bloc `@theme`)         |
| Ordre des sections                       | `src/routes/index.tsx`                   |
| Animations communes                      | `src/lib/motion.ts`                      |
| Envoi du formulaire (hero)               | `src/lib/contact.ts` (TODO : courriel)   |

Les lignes marquées **À CONFIRMER** / **À REMPLACER** dans `site.ts` sont à valider avec Alex
(services exacts, courriel, lien Facebook, texte original des avis Google, histoire du garage).

## Photos

Dépose les photos dans `public/images/` puis indique les chemins dans `site.images` :

```ts
images: {
  hero: '/images/hero.jpg',          // grande photo à droite du hero
  radiator: '/images/radiateur.jpg', // section diagonale Radiateurs
  shop: '/images/garage.jpg',
  about: '/images/alex.jpg',         // section diagonale À propos
  footer: ['/images/f1.jpg', '/images/f2.jpg', '/images/f3.jpg'],
},
```

Chaque service peut aussi avoir sa photo de tuile : ajoute `image: '/images/freins.jpg'` dans `services.items`.


Tant qu'un chemin est vide, un placeholder « atelier » s'affiche.
Pour le logo, remplace le contenu de `src/components/ui/Logo.tsx` par un `<img>`.

## Structure

```
src/
  data/site.ts            ← tout le contenu
  lib/                    ← motion, heures (ouvert/fermé), formulaire
  components/
    ui/                   ← briques réutilisables
      Button, Section/Container, SectionHeading/Eyebrow, Reveal/RevealGroup,
      DiagonalSplit, ServiceTile, Media, QuickBookingForm,
      Card/FeatureCard/IconBadge, CheckList/CheckBox, Stars, AnimatedNumber,
      Sparks, RadiatorArt, ImageFrame, Field, Logo
    layout/               ← Header (menu actif souligné), Footer, MobileCallBar
    sections/             ← Hero, Services, RadiatorPromo, Process, Reviews,
                            About, HoursLocation, CtaBand
```

## Composants utiles

```tsx
<Button href="tel:+18193782031" variant="primary|outline|ghost" size="sm|md|lg" icon={<Phone />}>Appeler</Button>

<Section id="x" tone="ink|ink-2|grid"><Container>…</Container></Section>

<SectionHeading eyebrow="Petit titre" title="Grand titre" subtitle="…" align="center" />

<RevealGroup className="grid gap-5 md:grid-cols-3">
  <FeatureCard icon={Wrench} title="…" description="…" highlight badge="Spécialité" />
</RevealGroup>

<DiagonalSplit reverse media={<Media src="/images/x.jpg" alt="" />}>
  …texte…
</DiagonalSplit>

<ServiceTile icon={Disc3} title="Freins" description="…" image="/images/freins.jpg" />

<CheckList items={['Réparation', 'Entretien', 'Soudure']} size="lg" accentLast />

<Sparks className="right-10 bottom-10" count={20} />
```

Les animations respectent `prefers-reduced-motion` pour les étincelles.

## Déploiement sur Vercel

Le plugin `nitro()` (dans `vite.config.ts`) compile le serveur en Vercel Functions ; Vercel détecte le projet tout seul.

1. Sur vercel.com : **Add New → Project**, importer ce repo. Garder les réglages détectés (build : `npm run build`).
2. **Settings → Environment Variables** : ajouter `RESEND_API_KEY`, `BOOKING_TO_EMAIL`, `BOOKING_FROM_EMAIL` (voir `.env.example`), puis redéployer.
3. Brancher le domaine dans **Settings → Domains**, et mettre la même adresse dans `url` de `src/data/site.ts`.

## Mise en ligne (checklist)

1. **Adresse du site** : dans `src/data/site.ts`, remplir `url` (ex. `"https://alexmecanique.ca"`, sans `/` à la fin).
   Active le lien canonique, le `sitemap.xml`, les aperçus de partage et l'URL dans les données Google.
2. **Formulaire de rendez-vous** (Resend) : chez l'hébergeur, définir les variables de `.env.example` :
   - `RESEND_API_KEY` : clé créée sur https://resend.com/api-keys
   - `BOOKING_TO_EMAIL` : courriel qui reçoit les demandes
   - `BOOKING_FROM_EMAIL` : expéditeur sur un domaine vérifié dans Resend.
     Sans domaine vérifié, Resend n'envoie qu'au courriel de votre propre compte.

   Sans ces variables, le formulaire affiche « appelez-nous » avec le numéro (aucune demande perdue en silence).
3. **À confirmer avec Alex** (lignes « À CONFIRMER » dans `site.ts`) : adresse (465 ou 481 rue Bertrand ?),
   heures du vendredi, note et nombre d'avis Google, lien de la page Facebook, courriel.
4. **Après la mise en ligne** :
   - Google Search Console : ajouter le site et soumettre `https://VOTRE-DOMAINE/sitemap.xml`
   - Tester les données structurées : https://search.google.com/test/rich-results
   - Vérifier que la fiche Google Business Profile a la même adresse, le même téléphone et les mêmes heures que le site
     (la cohérence de ces infos est le facteur n° 1 du référencement local).

`npm run build` régénère automatiquement `robots.txt`, `sitemap.xml` et `llms.txt` à partir de `site.ts`.
