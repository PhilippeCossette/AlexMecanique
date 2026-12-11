import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'motion/react'

type Props = {
  value: number
  decimals?: number
  suffix?: string
  duration?: number
  className?: string
}

/** Compteur qui monte jusqu'à `value` quand il devient visible. */
export function AnimatedNumber({ value, decimals = 0, suffix = '', duration = 1.6, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, {
      duration,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(v),
    })
    return () => controls.stop()
  }, [inView, value, duration])

  const formatted = display.toLocaleString('fr-CA', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })

  return (
    <span ref={ref} className={className}>
      {formatted}
      {suffix}
    </span>
  )
}
