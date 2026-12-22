export interface InviteRequest {
  email: string
  estate: string
  /** Honeypot: hidden from people, so only bots fill it in. */
  website: string
}

const SUBJECT = 'Yojnix pilot invite request'

/**
 * POSTs to VITE_FORM_ENDPOINT (api/invite.ts, or any service that takes JSON).
 * With no endpoint set, opens a pre-filled email in the visitor's email app.
 */
export async function submitInvite({ email, estate, website }: InviteRequest): Promise<void> {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT
  if (!endpoint) {
    const body = `Work email: ${email}\nIndustrial estate or city: ${estate}\n\nPlease consider my plant for the 2027 pilot.`
    window.location.href = `mailto:admin@yojnix.ai?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(body)}`
    return
  }

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, estate, _subject: SUBJECT, ...(website && { website }) }),
  })
  // A host without the function may answer 200 with a web page: that is not a success.
  const isPage = res.headers.get('Content-Type')?.includes('text/html')
  if (!res.ok || isPage) throw new Error(`Invite rejected: ${res.status}`)
}
