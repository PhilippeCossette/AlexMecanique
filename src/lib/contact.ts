import { createServerFn } from '@tanstack/react-start'

export type AppointmentRequest = {
  name: string
  phone: string
  vehicle: string
  service: string
  message: string
  /** Champ piège invisible : rempli seulement par les robots. */
  website?: string
}

function validate(input: unknown): AppointmentRequest {
  const d = (input ?? {}) as Record<string, unknown>
  const str = (k: string, max = 500) => String(d[k] ?? '').trim().slice(0, max)
  const data = {
    name: str('name', 100),
    phone: str('phone', 30),
    vehicle: str('vehicle', 100),
    service: str('service', 50),
    message: str('message', 2000),
    website: str('website', 200),
  }
  if (!data.name || !data.phone) throw new Error('Nom et téléphone requis')
  // Au moins 10 chiffres (numéro nord-américain)
  if (data.phone.replace(/\D/g, '').length < 10) throw new Error('Numéro de téléphone invalide')
  return data
}

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

/**
 * Envoie la demande de rendez-vous par courriel avec Resend (https://resend.com).
 *
 * Variables d'environnement à définir chez l'hébergeur (voir .env.example) :
 *   RESEND_API_KEY     clé API Resend
 *   BOOKING_TO_EMAIL   courriel qui reçoit les demandes (celui d'Alex)
 *   BOOKING_FROM_EMAIL expéditeur, sur un domaine vérifié dans Resend
 *                      (par défaut : onboarding@resend.dev, pour les tests seulement)
 *
 * Si l'envoi échoue ou n'est pas configuré, une erreur est renvoyée : le formulaire
 * affiche alors le message « appelez-nous », pour ne jamais perdre une demande en silence.
 */
export const sendAppointmentRequest = createServerFn({ method: 'POST' })
  .validator(validate)
  .handler(async ({ data }) => {
    // Robot : on fait semblant que tout va bien, sans rien envoyer
    if (data.website) return { ok: true as const }

    const apiKey = process.env.RESEND_API_KEY
    const to = process.env.BOOKING_TO_EMAIL
    const from = process.env.BOOKING_FROM_EMAIL || 'Alex Mécanique <onboarding@resend.dev>'

    if (!apiKey || !to) {
      console.error('[Rendez-vous] RESEND_API_KEY ou BOOKING_TO_EMAIL manquant. Demande non envoyée :', data)
      throw new Error("L'envoi de courriel n'est pas configuré")
    }

    const rows: [string, string][] = [
      ['Nom', data.name],
      ['Téléphone', data.phone],
      ['Véhicule', data.vehicle || '—'],
      ['Service', data.service || '—'],
      ['Message', data.message || '—'],
    ]
    const text = rows.map(([k, v]) => `${k} : ${v}`).join('\n')
    const html = `<h2>Nouvelle demande de rendez-vous</h2><table cellpadding="6">${rows
      .map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escape(v).replace(/\n/g, '<br>')}</td></tr>`)
      .join('')}</table>`

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: to.split(',').map((s) => s.trim()),
        subject: `Rendez-vous : ${data.name} (${data.service || 'demande'})`,
        text,
        html,
      }),
    })

    if (!res.ok) {
      console.error('[Rendez-vous] Échec Resend', res.status, await res.text().catch(() => ''))
      throw new Error("L'envoi a échoué")
    }
    return { ok: true as const }
  })
