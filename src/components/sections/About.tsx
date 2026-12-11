import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { site } from '~/data/site'
import { Container } from '~/components/ui/Section'
import { Reveal, RevealGroup, RevealItem } from '~/components/ui/Reveal'
import { Wipe } from '~/components/ui/Wipe'
import { ease } from '~/lib/motion'

const photos = [
  { src: '/images/about/about-1.avif', alt: 'Mécanicien qui inspecte le dessous d’un véhicule sur le pont élévateur' },
  { src: '/images/about/about-2.avif', alt: 'Mécanicien qui travaille dans le compartiment moteur' },
  { src: '/images/about/about-3.avif', alt: 'Main gantée sur un pneu pendant une vérification de roue' },
]

/** À propos : 3 photos en parallaxe en haut, titre et texte centrés, puis 3 cartes. */
export function About() {
  const { about, whyUs } = site
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  return (
    <section ref={ref} id="a-propos" className="overflow-hidden bg-ink py-16 md:py-24">
      <Container className="max-w-7xl">
        {/* Photos côte à côte en parallaxe : le centre va dans le sens inverse */}
        <div className="mx-auto grid max-w-5xl grid-cols-3 gap-3 pt-6 md:gap-6 md:pt-14">
          <ParallaxPhoto src={photos[0].src} alt={photos[0].alt} progress={scrollYProgress} y={['25%', '-25%']} />
          <ParallaxPhoto src={photos[1].src} alt={photos[1].alt} progress={scrollYProgress} y={['-18%', '18%']} />
          <ParallaxPhoto src={photos[2].src} alt={photos[2].alt} progress={scrollYProgress} y={['40%', '-40%']} />
        </div>

        {/* Titre + texte */}
        <Reveal className="mx-auto mt-10 flex max-w-4xl md:mt-16 flex-col items-center text-center md:mt-14">
          <Wipe delay={0.1}>
            <h2 className="text-balance text-4xl font-bold leading-[1.25] md:text-6xl">{about.title}</h2>
          </Wipe>
          <p className="mt-3 max-w-2xl text-lg text-white/60">{about.paragraphs[0]}</p>
        </Reveal>

        {/* 3 points, simples : un trait, un titre, une phrase */}
        <RevealGroup className="mx-auto mt-12 grid max-w-5xl gap-8 md:mt-16 md:grid-cols-3 md:gap-10" gap={0.12}>
          {whyUs.items.map((f) => (
            <RevealItem key={f.title} className="border-t border-line pt-5">
              <h3 className="text-2xl font-bold">{f.title}</h3>
              <p className="mt-2 text-sm text-white/60">{f.description}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  )
}

/** Photo qui se déplace à sa propre vitesse pendant le défilement. */
function ParallaxPhoto({ src, alt, progress, y }: { src: string; alt: string; progress: MotionValue<number>; y: [string, string] }) {
  const reduce = useReducedMotion()
  const ty = useTransform(progress, [0, 1], reduce ? ['0%', '0%'] : y)
  return (
    // Apparition à l'extérieur, parallaxe à l'intérieur (deux transforms séparés)
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease }}
    >
      <motion.div
        style={{ y: ty }}
        className="aspect-4/5 overflow-hidden rounded-2xl border border-line bg-ink-3 md:rounded-3xl"
      >
        <img src={src} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
      </motion.div>
    </motion.div>
  )
}
