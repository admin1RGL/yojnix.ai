# Yojnix landing page

`npm install`, then `npm run dev`. `npm run build` writes the site to `dist/` and the invite API to
`dist-server/`; `npm start` serves both. `npm test` checks the savings calculator.

## Invite form

With `VITE_FORM_ENDPOINT=/api/invite`, the form posts to `api/invite.ts`, which emails each request
through Resend. If the variable is empty, the visitor's own email app opens instead.
`VITE_` variables are read when you build. The live values are in `.env.production`, which is committed.
Nothing else stores the request, so don't delete those emails.

- **Email design and wording:** edit `api/_inviteEmail.ts`.
- **Locally:** copy `.env.example` to `.env`, fill it in, and restart `npm run dev`.
- **Live:** works on Vercel (`api/invite.ts`) and on Node hosts (`npm start`). Add `RESEND_API_KEY`,
  `INVITE_FROM` and `INVITE_TO` to the host's environment variables. Static-only hosting won't work.
- **WhatsApp:** set `VITE_WHATSAPP_NUMBER` (country code + number) in `.env.production`. Empty hides every WhatsApp link.
- `npm run preview` serves only the page, so the form shows an error there.
# yojnix.ai
