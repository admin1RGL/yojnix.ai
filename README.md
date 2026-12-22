# Yojnix landing page

`npm install`, then `npm run dev`. `npm run build` writes the site to `dist/`.

## Invite form

The form posts to `/api/invite` (`api/invite.ts`), which emails each request through Resend.
Nothing else stores the request, so don't delete those emails.

- **Email design and wording:** edit `api/_inviteEmail.ts`.
- **Locally:** copy `.env.example` to `.env`, fill it in, and restart `npm run dev`.
- **Live:** `api/invite.ts` works as is on Vercel. Add `RESEND_API_KEY`, `INVITE_FROM` and `INVITE_TO`
  to the project's environment variables. Other hosts need a small adapter, and static-only hosting won't work.
- `npm run preview` serves only the page, so the form shows an error there.
# yojnix.ai
