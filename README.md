<p align="center">
  <a href="https://yojnix.ai"><img src="docs/readme/banner.png" width="100%" alt="Yojnix. Some traditions are worth keeping. Some aren't. Coming in 2027, by invitation."></a>
</p>

<p align="center">
  <b>Our art forms have lasted centuries. So have the ways our factories buy.<br>We're keeping only one of them.</b>
</p>

<p align="center">
  <a href="https://yojnix.ai"><img src="https://img.shields.io/badge/Visit-yojnix.ai-A33F1C?style=for-the-badge" alt="Visit yojnix.ai"></a>
  <img src="https://img.shields.io/badge/React-19-18206B?style=for-the-badge&logo=react&logoColor=white" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-7-18206B?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 7">
  <img src="https://img.shields.io/badge/Vite-8-3E6B4F?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 8">
  <img src="https://img.shields.io/badge/Tailwind-3-3E6B4F?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 3">
</p>

<p align="center">
  <a href="#what-is-yojnix">About</a> ·
  <a href="#the-gallery">Gallery</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#settings">Settings</a> ·
  <a href="#going-live">Going live</a> ·
  <a href="#troubleshooting">Troubleshooting</a>
</p>

<p align="center"><img src="docs/readme/stripe.svg" width="100%" height="6" alt=""></p>

## What is Yojnix?

<img src="docs/readme/kolam.svg" align="right" width="220" alt="A Kolam: thirteen dots joined by looping lines into one pattern">

**Many small dots. One unbroken line.**

Small and mid-sized Indian factories often pay more for everyday items, simply because each one buys on its own. Yojnix™ is being built to change that. The first pilot runs in 2027, in one industrial estate.

- **No fee to join.** Yojnix is paid only from savings it delivers.
- **Never a middleman.** Plants order from and pay their suppliers directly.
- **Private by design.** Volumes, prices and suppliers are never shown to other plants.

This repository is the landing page: it tells that story and collects invite requests.

<br clear="right">

## What's on the page

| Section | What visitors can do |
| :-- | :-- |
| **Lippan hero** | Touch a mirrored clay wall and watch it catch the light |
| **Savings calculator** | Slide to their monthly spend and see an estimated yearly saving |
| **Buying alone** | Tap the items their plant still buys on its own |
| **Art gallery** | Turn over twelve art forms to find twelve buying habits |
| **Kolam** | Watch the pattern draw itself, then draw it again |
| **Founder's letter and FAQ** | Hear from Sachin Sharma and get honest answers |
| **Invite form** | Ask for an invite by form or WhatsApp |

<p align="center"><img src="docs/readme/stripe.svg" width="100%" height="6" alt=""></p>

## The gallery

Twelve Indian art forms, each paired with a buying habit worth leaving behind.

<table>
  <tr>
    <td align="center" width="25%"><img src="public/art/warli.jpg" width="180" alt="Warli art"><br><b>Warli</b><br><sub>Maharashtra</sub><br><i>Everyone dances in a circle. Nobody buys in one.</i></td>
    <td align="center" width="25%"><img src="public/art/madhubani.jpg" width="180" alt="Madhubani art"><br><b>Madhubani</b><br><sub>Bihar</sub><br><i>The big fish get the best price.</i></td>
    <td align="center" width="25%"><img src="public/art/gond.jpg" width="180" alt="Gond art"><br><b>Gond</b><br><sub>Madhya Pradesh</sub><br><i>A thousand dots. No picture.</i></td>
    <td align="center" width="25%"><img src="public/art/kalamkari.jpg" width="180" alt="Kalamkari art"><br><b>Kalamkari</b><br><sub>Andhra Pradesh</sub><br><i>Still done by hand.</i></td>
  </tr>
  <tr>
    <td align="center" width="25%"><img src="public/art/pattachitra.jpg" width="180" alt="Pattachitra art"><br><b>Pattachitra</b><br><sub>Odisha</sub><br><i>Framed by the same borders.</i></td>
    <td align="center" width="25%"><img src="public/art/pichwai.jpg" width="180" alt="Pichwai art"><br><b>Pichwai</b><br><sub>Rajasthan</sub><br><i>Same pond. Different prices.</i></td>
    <td align="center" width="25%"><img src="public/art/kerala-mural.jpg" width="180" alt="Kerala mural art"><br><b>Kerala mural</b><br><sub>Kerala</sub><br><i>A lamp that waits to be lit.</i></td>
    <td align="center" width="25%"><img src="public/art/phad.jpg" width="180" alt="Phad art"><br><b>Phad</b><br><sub>Rajasthan</sub><br><i>A very long scroll.</i></td>
  </tr>
  <tr>
    <td align="center" width="25%"><img src="public/art/saura.jpg" width="180" alt="Saura art"><br><b>Saura</b><br><sub>Odisha</sub><br><i>A window with no view.</i></td>
    <td align="center" width="25%"><img src="public/art/mandana.jpg" width="180" alt="Mandana art"><br><b>Mandana</b><br><sub>Rajasthan</sub><br><i>Redrawn every season.</i></td>
    <td align="center" width="25%"><img src="public/art/kolam.jpg" width="180" alt="Kolam art"><br><b>Kolam</b><br><sub>Tamil Nadu</sub><br><i>The same doorstep, every morning.</i></td>
    <td align="center" width="25%"><img src="public/art/lippan.jpg" width="180" alt="Lippan art"><br><b>Lippan</b><br><sub>Gujarat</sub><br><i>Every mirror gives something away.</i></td>
  </tr>
</table>

<p align="center"><img src="docs/readme/stripe.svg" width="100%" height="6" alt=""></p>

## Quick start

```bash
git clone https://github.com/admin1RGL/yojnix.ai.git
cd yojnix.ai
npm install
cp .env.example .env   # then fill in your values
npm run dev            # http://localhost:3000
```

| Command | What it does |
| :-- | :-- |
| `npm run dev` | Starts the site and the invite API, with live reload |
| `npm run build` | Type-checks, then builds the site to `dist/` and the API to `dist-server/` |
| `npm start` | Serves the finished build, page and API together |
| `npm test` | Checks the savings calculator |
| `npm run preview` | Serves the page only, so the invite form shows an error |

## How an invite travels

```mermaid
flowchart LR
    A[Visitor fills in the form] --> B["POST /api/invite"]
    B --> C{Valid request?}
    C -- No --> D[Form shows an error]
    C -- Yes --> E[Resend]
    E --> F[Email in the team inbox]
```

A hidden field quietly catches bots, and the Resend key never reaches the browser.

> [!IMPORTANT]
> The email is the only record of an invite request. Nothing else stores it, so don't delete those emails.

## Settings

| Variable | Where it goes live | Purpose |
| :-- | :-- | :-- |
| `VITE_FORM_ENDPOINT` | `.env.production` | Where the form sends requests: `/api/invite`. If empty, the visitor's own email app opens |
| `VITE_WHATSAPP_NUMBER` | `.env.production` | Country code and number, digits only. If empty, WhatsApp links are hidden |
| `RESEND_API_KEY` | Host's secrets | Lets the server send email |
| `INVITE_FROM` | Host's secrets | The sender. Use a domain verified in Resend |
| `INVITE_TO` | Host's secrets | The inbox that receives invite requests |

> [!WARNING]
> `.env.production` is committed, and every `VITE_` value is visible in the browser. Keep secrets out of both.

## Going live

1. Add `RESEND_API_KEY`, `INVITE_FROM` and `INVITE_TO` to your host's secrets.
2. Push to `main`, then deploy the latest commit.
3. Open the site, send yourself a test invite and check that it arrives.

It runs on any Node host (`npm run build`, then `npm start`) and on Vercel (through `api/invite.ts`). Static-only hosting won't work, because the form needs the API.

## Troubleshooting

| What you see | What to do |
| :-- | :-- |
| Outlook or another mail app opens | `VITE_FORM_ENDPOINT` was empty when the site was built. Set it and redeploy |
| The WhatsApp link is missing | `VITE_WHATSAPP_NUMBER` was empty when the site was built. Set it and redeploy |
| The form shows an error | Look for `Invite not sent` in the host's logs. It gives the reason |
| Resend refuses to send | `onboarding@resend.dev` only reaches your own Resend account's email. Verify your domain |

## Where things live

```text
api/
  invite.ts            receives invite requests and sends them through Resend
  _inviteEmail.ts      the design and wording of the email
src/
  components/          one file per section of the page
  data/artForms.ts     the twelve art forms and their buying habits
  lib/                 savings maths, form sending, WhatsApp link
public/                logos, art and photos
server.js              serves the page and API on a Node host
tailwind.config.ts     colours, fonts and animations
```

<p align="center"><img src="docs/readme/stripe.svg" width="100%" height="6" alt=""></p>

<p align="center">
  <img src="public/logo-mark.png" height="56" alt="Yojnix logo"><br>
  <b>Procurement, planned.</b><br>
  <a href="https://yojnix.ai">yojnix.ai</a> · <a href="mailto:admin@yojnix.ai">admin@yojnix.ai</a><br>
  <sub>Yojnix™ is a trademark.</sub>
</p>
