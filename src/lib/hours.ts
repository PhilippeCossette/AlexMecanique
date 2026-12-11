import type { DayHours } from '~/data/site'

const TIMEZONE = 'America/Toronto'

/** "08:00" -> "8 h", "18:30" -> "18 h 30" */
export function formatTime(t: string) {
  const [h, m] = t.split(':').map(Number)
  return m ? `${h} h ${String(m).padStart(2, '0')}` : `${h} h`
}

export function formatRange(d: DayHours) {
  if (!d.open || !d.close) return 'Fermé'
  return `${formatTime(d.open)} à ${formatTime(d.close)}`
}

/** Heure actuelle à Trois-Rivières, peu importe le fuseau du visiteur. */
function nowInShopTimezone() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: TIMEZONE,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(new Date())
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? ''
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  return {
    day: days.indexOf(get('weekday')),
    minutes: (Number(get('hour')) % 24) * 60 + Number(get('minute')),
  }
}

const toMinutes = (t: string) => {
  const [h, m] = t.split(':').map(Number)
  return h * 60 + m
}

export type OpenStatus = { isOpen: boolean; today: number; label: string }

export function getOpenStatus(days: DayHours[]): OpenStatus {
  const { day, minutes } = nowInShopTimezone()
  const today = days.find((d) => d.day === day)
  if (today?.open && today.close) {
    const o = toMinutes(today.open)
    const c = toMinutes(today.close)
    if (minutes >= o && minutes < c) {
      return { isOpen: true, today: day, label: `Ouvert · ferme à ${formatTime(today.close)}` }
    }
    if (minutes < o) {
      return { isOpen: false, today: day, label: `Fermé · ouvre à ${formatTime(today.open)}` }
    }
  }
  // Prochain jour ouvert
  for (let i = 1; i <= 7; i++) {
    const next = days.find((d) => d.day === (day + i) % 7)
    if (next?.open) {
      return {
        isOpen: false,
        today: day,
        label: `Fermé · ouvre ${i === 1 ? 'demain' : next.label.toLowerCase()} à ${formatTime(next.open)}`,
      }
    }
  }
  return { isOpen: false, today: day, label: 'Fermé' }
}
