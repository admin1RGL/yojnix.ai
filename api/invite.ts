import { inviteEmail } from './_inviteEmail.js'

/**
 * POST /api/invite: emails an invite request through Resend.
 * Runs as a Vercel Function, through server.js on a Node host, and through vite.config.ts in development.
 * The API key stays on the server and never reaches the browser.
 */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const reply = (status: number, body: { ok: boolean; error?: string }) =>
  Response.json(body, { status })

export async function POST(request: Request): Promise<Response> {
  let data: Record<string, unknown> | null
  try {
    data = await request.json()
  } catch {
    data = null
  }
  if (!data || typeof data !== 'object') return reply(400, { ok: false, error: 'invalid_request' })

  // Hidden field that only bots fill in: pretend it worked, send nothing.
  if (data.website) return reply(200, { ok: true })

  const email = String(data.email ?? '').trim()
  const estate = String(data.estate ?? '').trim().slice(0, 200)
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return reply(400, { ok: false, error: 'invalid_email' })
  }

  const { RESEND_API_KEY, INVITE_FROM, INVITE_TO } = process.env
  if (!RESEND_API_KEY || !INVITE_FROM || !INVITE_TO) {
    console.error('Invite not sent: set RESEND_API_KEY, INVITE_FROM and INVITE_TO.')
    return reply(500, { ok: false, error: 'not_configured' })
  }

  // The email is the only record, so if it fails the visitor must see an error.
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: INVITE_FROM,
        to: INVITE_TO,
        reply_to: email,
        ...inviteEmail({ email, estate, receivedAt: new Date() }),
      }),
    })
    if (!res.ok) throw new Error(`Resend responded ${res.status}: ${await res.text()}`)
  } catch (err) {
    console.error('Invite not sent.', err)
    return reply(502, { ok: false, error: 'send_failed' })
  }
  return reply(200, { ok: true })
}
