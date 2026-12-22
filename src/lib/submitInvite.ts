export interface InviteRequest {
  email: string
  location: string
  /** Honeypot: hidden from people, so only bots fill it in. */
  website: string
}

/** Handled by api/invite.ts, which emails the request through Resend. */
export async function submitInvite(data: InviteRequest): Promise<void> {
  const res = await fetch('/api/invite', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  // A host without the function may answer 200 with a web page, so check the body too.
  const result = await res.json()
  if (!res.ok || !result.ok) throw new Error(`Invite rejected: ${result.error ?? res.status}`)
}
