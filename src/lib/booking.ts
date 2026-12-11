import { useSyncExternalStore } from 'react'

/** État global (tout simple) du panneau de rendez-vous. */
let open = false
const listeners = new Set<() => void>()

function set(value: boolean) {
  if (open === value) return
  open = value
  listeners.forEach((l) => l())
}

export const openBooking = () => set(true)
export const closeBooking = () => set(false)

export function useBookingOpen() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    () => open,
    () => false,
  )
}

/** Ancre utilisée par les liens qui ouvrent le panneau. */
export const BOOKING_HASH = '#rendez-vous'
