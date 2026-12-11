import { createFileRoute } from '@tanstack/react-router'
import { MotionConfig } from 'motion/react'
import { Header } from '~/components/layout/Header'
import { Footer } from '~/components/layout/Footer'
import { MobileCallBar } from '~/components/layout/MobileCallBar'
import { BookingSheet } from '~/components/ui/BookingSheet'
import { Hero } from '~/components/sections/Hero'
import { Services } from '~/components/sections/Services'
import { WhyChoose } from '~/components/sections/WhyChoose'
import { Process } from '~/components/sections/Process'
import { Reviews } from '~/components/sections/Reviews'
import { About } from '~/components/sections/About'
import { HoursLocation } from '~/components/sections/HoursLocation'
import { CtaBand } from '~/components/sections/CtaBand'

export const Route = createFileRoute('/')({
  component: HomePage,
})

/**
 * Page d'accueil — l'ordre des sections se change ici.
 * Tout le texte vient de ~/data/site.ts
 */
function HomePage() {
  return (
    // reducedMotion="user" : respecte le réglage « réduire les animations » du visiteur
    <MotionConfig reducedMotion="user">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-ink"
      >
        Aller au contenu
      </a>
      <Header />
      <main id="contenu" tabIndex={-1} className="outline-none">
        <Hero />
        <Services />
        <Reviews />
        <WhyChoose />
        <Process />
        <About />
        <HoursLocation />
        <CtaBand />
      </main>
      <Footer />
      <MobileCallBar />
      <BookingSheet />
    </MotionConfig>
  )
}
