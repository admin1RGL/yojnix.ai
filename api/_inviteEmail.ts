/**
 * Template for the invite request email. Edit the wording and colours here.
 * The leading underscore stops Vercel from treating this file as an endpoint.
 * Email apps need table layouts and inline styles, so Tailwind can't be used.
 */
interface InviteDetails {
  email: string
  location: string
  receivedAt: Date
}

interface Theme {
  page: string
  header: string
  logo: string
  heading: string
  card: string
  line: string
  link: string
  button: string
  buttonText: string
  /** Rows of coloured blocks across the top of the email. */
  pattern: string[][]
  blockHeight: number
}

const NAVY = '#171F6A'
const FOREST = '#3D694E'
const MARIGOLD = '#F1C74E'
const RUST = '#A23E1C'
const CREAM = '#F2E5D2'
const SAND = '#EAD7B7'

const repeat = (colours: string[], times: number) => Array.from({ length: times }, () => colours).flat()
const checks = (a: string, b: string) => [repeat([a, b], 10), repeat([b, a], 10)]

export const themes = {
  classic: {
    page: SAND, header: CREAM, logo: NAVY, heading: RUST, card: CREAM, line: '#E0CFB5',
    link: NAVY, button: NAVY, buttonText: '#FFFFFF',
    pattern: [[NAVY, FOREST, MARIGOLD, RUST]], blockHeight: 4,
  },
  indigo: {
    page: '#E3E4EE', header: NAVY, logo: '#FFFFFF', heading: MARIGOLD, card: '#FFFFFF', line: '#DCDDE8',
    link: NAVY, button: MARIGOLD, buttonText: '#1E1E1E',
    pattern: checks(NAVY, MARIGOLD), blockHeight: 10,
  },
  forest: {
    page: '#DDE5DA', header: FOREST, logo: '#FFFFFF', heading: '#FFFFFF', card: '#FBF6EC', line: '#DDE3D3',
    link: FOREST, button: FOREST, buttonText: '#FFFFFF',
    pattern: [repeat([MARIGOLD, FOREST, CREAM, FOREST], 5)], blockHeight: 12,
  },
  terracotta: {
    page: SAND, header: RUST, logo: '#FFFFFF', heading: '#FFFFFF', card: '#FBF3E6', line: '#EBD5C0',
    link: RUST, button: RUST, buttonText: '#FFFFFF',
    pattern: checks(RUST, CREAM), blockHeight: 10,
  },
  marigold: {
    page: CREAM, header: MARIGOLD, logo: NAVY, heading: NAVY, card: '#FFFFFF', line: '#F0E3C4',
    link: NAVY, button: NAVY, buttonText: '#FFFFFF',
    pattern: [repeat([NAVY, FOREST, MARIGOLD, RUST], 5), repeat([RUST, MARIGOLD, FOREST, NAVY], 5)], blockHeight: 8,
  },
} satisfies Record<string, Theme>

/** The colours in use. Change this name to switch. */
const ACTIVE_THEME: keyof typeof themes = 'classic'

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const SANS = 'Inter,Helvetica,Arial,sans-serif'
const SERIF = "'Cormorant Garamond',Georgia,'Times New Roman',serif"

const row = (line: string, label: string, valueHtml: string) => `
          <tr>
            <td style="padding:16px 0;border-top:1px solid ${line};font-family:${SANS};">
              <div style="font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#6B6B6B;">${label}</div>
              <div style="padding-top:6px;font-size:16px;line-height:1.5;color:#1E1E1E;word-break:break-word;">${valueHtml}</div>
            </td>
          </tr>`

export function inviteEmail(
  { email, location, receivedAt }: InviteDetails,
  t: Theme = themes[ACTIVE_THEME],
) {
  const received = `${new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'long',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  }).format(receivedAt)} IST`
  const place = location || 'Not given'
  const safeEmail = escapeHtml(email)
  const mailto = escapeHtml(
    `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent('Your Yojnix™ invite request')}`,
  )

  const pattern = t.pattern
    .map((colours) => {
      const cells = colours
        .map((c) => `<td width="${100 / colours.length}%" height="${t.blockHeight}" bgcolor="${c}" style="font-size:0;line-height:0;"></td>`)
        .join('')
      return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="table-layout:fixed;"><tr>${cells}</tr></table>`
    })
    .join('')

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>New invite request</title>
</head>
<body style="margin:0;padding:0;background:${t.page};">
  <div style="display:none;max-height:0;overflow:hidden;">${safeEmail} · ${escapeHtml(place)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${t.page}">
    <tr><td align="center" style="padding:32px 16px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${t.card}" style="max-width:560px;">
        <tr><td>${pattern}</td></tr>
        <tr><td bgcolor="${t.header}" style="padding:32px 28px 24px;">
          <div style="font-family:${SANS};font-size:16px;font-weight:600;letter-spacing:0.14em;color:${t.logo};">YOJNIX™</div>
          <h1 style="margin:28px 0 0;font-family:${SERIF};font-size:34px;line-height:1.1;font-weight:500;color:${t.heading};">New invite request</h1>
        </td></tr>
        <tr><td style="padding:0 28px 36px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${row(
            t.line,
            'Work email',
            `<a href="${mailto}" style="color:${t.link};">${safeEmail}</a>`,
          )}${row(t.line, 'Industrial estate or city', escapeHtml(place))}${row(t.line, 'Received', received)}
          </table>
          <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:16px;"><tr>
            <td bgcolor="${t.button}" style="border-radius:999px;">
              <a href="${mailto}" style="display:inline-block;padding:14px 26px;font-family:${SANS};font-size:13px;font-weight:600;color:${t.buttonText};text-decoration:none;">Reply to this request</a>
            </td>
          </tr></table>
        </td></tr>
      </table>
      <div style="padding-top:16px;font-family:${SANS};font-size:11px;line-height:1.6;color:#4A4A4A;">Sent from the invite form on the Yojnix™ website.</div>
    </td></tr>
  </table>
</body>
</html>`

  const text = `New invite request

Work email: ${email}
Industrial estate or city: ${place}
Received: ${received}

Reply to this email to answer them directly.`

  return { subject: `Yojnix invite request: ${email}`, html, text }
}
