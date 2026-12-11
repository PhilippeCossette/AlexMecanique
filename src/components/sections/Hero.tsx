import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { CalendarCheck, ChevronRight, Phone } from 'lucide-react'
import { site } from '~/data/site'
import { Button } from '~/components/ui/Button'
import { Stars } from '~/components/ui/Stars'
import { Sparks } from '~/components/ui/Sparks'
import { RadiatorArt } from '~/components/ui/RadiatorArt'
import { openBooking } from '~/lib/booking'
import { Media } from '~/components/ui/Media'
import { ease } from '~/lib/motion'

/**
 * Hero : texte à gauche qui se fond dans la photo, grande photo à droite. Le bouton rendez-vous ouvre le panneau de réservation.
 */
export function Hero() {
  const { hero, google, images } = site
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 1.08])

  const up = (delay: number) => ({
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease },
  })

  return (
    <section id="top" ref={ref} className="relative flex min-h-svh flex-col overflow-hidden bg-ink pt-16">
      {/* Photo : fond plein écran sur mobile, moitié droite coupée en diagonale dès la tablette */}
      <div className="absolute inset-0 overflow-hidden md:left-[36%] md:[clip-path:polygon(22%_0,100%_0,100%_100%,0_100%)]">
        <motion.div style={{ y: photoY, scale: photoScale }} className="absolute inset-0">
          <Media
            src={images.hero}
            priority
            alt="Mécanicien au travail chez Alex Mécanique, à Trois-Rivières"
            fallback={
              <>
                <RadiatorArt className="absolute right-[12%] top-[16%] h-64 w-72 md:h-80 md:w-96" delay={0.5} />
                <RadiatorArt className="absolute bottom-[14%] right-[46%] hidden h-44 w-52 md:block" delay={0.7} />
                <Sparks className="right-[30%] top-[46%]" />
              </>
            }
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/45 md:bg-gradient-to-r md:from-black/85 md:via-black/40 md:to-transparent" />
      </div>

      {/* Panneau texte : fond qui se fond doucement dans la photo */}
      <div className="relative z-10 flex flex-1 items-center md:w-[62%]">
        <div aria-hidden className="bg-grid absolute inset-0 hidden opacity-60 [mask-image:linear-gradient(to_right,black_40%,transparent)] md:block" />
        <div className="relative w-full px-5 py-12 md:py-20 md:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] md:pr-8 xl:pr-[20%]">
          <h1 className="text-[clamp(2.5rem,6vw,4.25rem)] font-bold leading-[1.1]">
            <motion.span className="block" {...up(0.2)}>
              {hero.titleLine1}
            </motion.span>
            <motion.span className="block text-brand" {...up(0.32)}>
              {hero.titleAccent}
            </motion.span>
          </h1>

          <motion.p className="mt-5 max-w-md text-lg text-muted" {...up(0.44)}>
            {hero.subtitle}
          </motion.p>

          <motion.div className="mt-7 flex gap-3" {...up(0.56)}>
            <Button type="button" onClick={openBooking} icon={<CalendarCheck size={18} />}>
              {site.headerCta}
            </Button>
            {/* Appeler : icône seule sur mobile, avec texte dès la tablette */}
            <Button
              href={site.contact.phoneHref}
              variant="outline"
              icon={<Phone size={18} />}
              aria-label={`${hero.primaryCta} ${site.contact.phone}`}
              className="w-11 shrink-0 max-sm:px-0! sm:w-auto"
            >
              <span className="hidden sm:inline">{hero.primaryCta}</span>
            </Button>
          </motion.div>

          {/* Note Google */}
          <motion.a
            href="#avis"
            {...up(0.68)}
            className="group mt-10 flex w-fit items-center gap-4 border-t border-white/10 pt-6"
          >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white shadow-sm">
              <GoogleG className="size-5" />
            </span>
            <span className="font-display text-4xl font-bold leading-none">{google.rating.toLocaleString('fr-CA')}</span>
            <span className="flex flex-col gap-1">
              <Stars rating={google.rating} size={15} />
              <span className="flex items-center gap-0.5 text-sm text-muted transition-colors group-hover:text-white">
                {google.reviewCount} avis sur Google
                <ChevronRight size={15} strokeWidth={2.25} className="transition-transform group-hover:translate-x-0.5" />
              </span>
            </span>
          </motion.a>
        </div>
      </div>
    </section>
  )
}

/** Logo « G » de Google en couleurs. */
function GoogleG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z" />
      <path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84Z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A10.94 10.94 0 0 0 12 1 11 11 0 0 0 2.18 7.06L5.84 9.9C6.71 7.3 9.14 5.38 12 5.38Z" />
    </svg>
  )
}
