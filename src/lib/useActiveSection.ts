import { useEffect, useState } from 'react'

/** Retourne l'id de la section visible à l'écran (pour souligner le lien du menu). */
export function useActiveSection(ids: string[]) {
  // Vide tant qu'on est dans le haut de page (hero #top) : aucun lien souligné
  const [active, setActive] = useState('')

  useEffect(() => {
    const els = ['top', ...ids].map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id === 'top' ? '' : visible.target.id)
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: [0, 0.25, 0.5, 1] },
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ids.join(',')])

  return active
}
