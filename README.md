<div align="center">

<a href="https://chxndans.vercel.app"><img src="app/opengraph-image.png" alt="Chandan Verma, full-stack web and mobile developer" width="820"></a>

# Chandan Verma — Portfolio

**An animated portfolio with a real backend: bookings, an admin panel and email alerts.**

[![Live demo](https://img.shields.io/badge/Live_demo-0d0e10?style=for-the-badge&logo=vercel&logoColor=white)](https://chxndans.vercel.app)
[![Hire me](https://img.shields.io/badge/Hire_me-10b981?style=for-the-badge)](https://chxndans.vercel.app/contact/book-project)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0a66c2?style=for-the-badge)](https://www.linkedin.com/in/chandan-verma-5b3b0337b/)

![Open source](https://img.shields.io/badge/Open_source-MIT-3fcf8e)
![Open to collab](https://img.shields.io/badge/Open_to-collaboration-f59e0b)

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · GSAP · Supabase

[Features](#features) · [How it works](#how-it-works) ·
[Challenges](#challenges-i-solved) · [Use this template](#make-it-your-own) ·
[Run locally](#local-development) · [Deploy](#deployment) · [Collaborate](#open-to-collaborate)

</div>

> **Like this portfolio? Make it yours.** The code is open source, so you can fork it, add your own
> details and launch your own site. Start with [Make it your own](#make-it-your-own).

## Preview

<img src="public/readme/preview.webp" alt="Home page on desktop and mobile">

## Features

- **Portfolio pages:** home, work (with per-project pages), services (with per-service pages), about
  (experience, skills, achievements, clubs and events), contact (book a call, book a project, FAQ)
- **Animations:** GSAP scroll effects, Lenis smooth scrolling, illustrated scenes, an animated
  terminal and a GitHub-style contribution graph (illustrative, not live data)
- **Mobile navigation:** app-style bottom tab bar on phones and tablets
- **WhatsApp button:** floating on every public page, opens a chat with a pre-filled message
- **Background music:** play/pause button in the navbar; never autoplays, pauses when the tab is hidden
- **Forms backed by server actions:** a honeypot field catches simple bots, and call slots (IST) that
  are already booked can't be booked again
- **Admin panel** (`/admin`): dashboard with activity chart and status breakdowns, inbox for messages
  (new / read / archived), and bookings (pending / confirmed / done / cancelled) with filters
- **Email alerts** for new messages and bookings via SMTP (optional). They also act as a backup when
  the database is unreachable
- **SEO:** sitemap, robots, Open Graph image, real 404s for unknown project/service slugs (`proxy.ts`)

## How it works

```mermaid
flowchart LR
    V[Visitor] --> F[Contact and booking forms]
    F --> A[Server actions]
    A --> S{Storage}
    S -->|Vercel| DB[(Supabase)]
    S -->|Local or VPS| J[(JSON files)]
    DB --> P[Admin panel]
    J --> P
    A -->|Alert, or backup if saving fails| E[Email]
```

## Challenges I solved

- **Two people booking the same slot:** the slot is checked again inside the write. In Supabase, a
  version number makes a write fail and retry if someone else saved first; in file mode, writes go
  through a queue.
- **Losing a lead when the database is down:** the request times out quickly and the submission is
  emailed instead, marked `[Not saved]`. The visitor sees an error only if the email fails too.
- **Wrong status codes for missing pages:** unknown project and service URLs would stream a "not found"
  page with status 200. `proxy.ts` catches them first, so search engines get a real 404.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router, Cache Components), React 19, TypeScript |
| Styling and motion | Tailwind CSS 4, GSAP, Lenis |
| Storage | Supabase (Postgres), or JSON files for local dev and VPS |
| Email | Nodemailer (SMTP) |

## Make it your own

You're welcome to use this code for your own portfolio, for free.

1. **Fork** this repo (a star is appreciated too), then follow [Local development](#local-development).
2. **Add your details** in `lib/content.ts`: name, contact links, projects, skills, experience and services.
3. **Replace the images** in `public/`, plus `app/icon.png`, `app/apple-icon.png` and
   `app/opengraph-image.png` (with its `.alt.txt` file).
4. **Change the text that lives outside `content.ts`:** page titles in `app/layout.tsx`, the WhatsApp
   message, and a few home and about components. This finds most of it:

   ```bash
   grep -rnE "Chandan|chandan|Invertis" app components
   ```

5. **Set your own** `.env.local`, then [deploy](#deployment).

**Please don't reuse** my photos, personal details, project screenshots, club logos or the background
music. The license covers the code only. A credit link back to this repo is optional but
always nice to see.

## Local development

Requires Node.js 22 or newer.

```bash
git clone https://github.com/chandanXcoder/chxndans.git
cd chxndans
npm install
npm run dev
```

| Command         | What it does               |
| --------------- | -------------------------- |
| `npm run dev`   | Start the dev server       |
| `npm run build` | Production build           |
| `npm start`     | Serve the production build |
| `npm run lint`  | Run ESLint                 |

## Environment (`.env.local`)

```bash
# Admin panel login (password required)
ADMIN_PASSWORD=choose-a-strong-password
ADMIN_SECRET=long-random-string        # recommended, signs the login cookie: `openssl rand -hex 32`

# Public URL, used in SEO and links in alert emails
NEXT_PUBLIC_SITE_URL=https://your-domain.com

# Supabase storage (required on Vercel; without it, data goes to data/*.json)
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key   # server only, never expose it

# Email alerts for new messages/bookings (optional; skipped if missing)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=you@gmail.com
SMTP_PASS=your-16-char-app-password
NOTIFY_TO=you@gmail.com                # defaults to site.email in lib/content.ts
```

**Gmail App Password:** turn on 2-Step Verification on your Google account, then go to
https://myaccount.google.com/apppasswords, create one, and paste it (without spaces) as `SMTP_PASS`.

## Editing content

All site copy and data (name, contact details, socials, hero text, stats, projects, services,
experience, etc.) lives in **`lib/content.ts`**. Items marked `TODO` there are placeholders.
Images go in `public/` (`public/projects/`, `public/clubs/`, `public/events/<event>/`).

- WhatsApp number: `site.whatsapp` in `lib/content.ts`; pre-filled message: `components/WhatsAppButton.tsx`
- Background track: replace `public/music/background.mp3`
- Call time slots: `CALL_TIMES` in `lib/store.ts`

## Project structure

<details>
<summary><b>Show folders and key files</b></summary>

```
app/                 Routes (App Router)
  actions.ts         Server actions for the public forms
  admin/             Admin panel: dashboard, messages, bookings, login, actions
  about/ contact/ services/ work/
components/          UI sections, forms, illustrations, admin components
lib/
  content.ts         All site copy and data
  store.ts           Storage (Supabase or JSON files), booking slots
  auth.ts            Admin login cookie
  notify.ts          Email alerts
  site-url.ts        Public site URL
scripts/
  import-data.mjs    Copies local JSON data into Supabase
supabase/schema.sql  Table for messages and bookings
public/              Images and music
proxy.ts             404s for unknown /work and /services slugs
data/                messages.json, bookings.json (created at runtime, git-ignored)
```

</details>

## Deployment

<details>
<summary><b>Deploy on Vercel (with Supabase)</b></summary>

Vercel can't write files, so messages and bookings are stored in Supabase there.

1. Create a Supabase project. Open **SQL Editor**, paste `supabase/schema.sql` and click **Run**.
2. Supabase → **Project Settings → API**: copy the **Project URL** and the **service_role** key.
   Never use the service_role key in client code or expose it publicly.
3. Vercel → **Settings → Environment Variables**: add `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`.
   Also add everything else from `.env.local` (admin login, `SMTP_*`, `NOTIFY_TO`, `NEXT_PUBLIC_SITE_URL`);
   `.env.local` itself is never deployed.
4. Redeploy.

If Supabase is unreachable (free projects pause when unused), form submissions are emailed with a
"[Not saved]" subject instead of being lost. Restore the project from the Supabase dashboard.

To copy existing local data into Supabase, put the two Supabase vars in `.env.local` and run
`node --env-file=.env.local scripts/import-data.mjs`.

Without the Supabase vars, `lib/store.ts` falls back to the JSON files in `data/` (local dev and VPS).

</details>

<details>
<summary><b>Deploy on a VPS (PM2 and Nginx)</b></summary>

```bash
git clone https://github.com/chandanXcoder/chxndans.git && cd chxndans
# create .env.local as above
npm ci && npm run build
npm i -g pm2
pm2 start npm --name chandan -- start   # serves on port 3000
pm2 save && pm2 startup
```

Put Nginx in front (`proxy_pass http://127.0.0.1:3000;`) and add HTTPS with Certbot. HTTPS is required:
the admin login cookie is `secure` in production.

**Updating:** `git pull && npm ci && npm run build && pm2 restart chandan`

#### Your data

Unless the Supabase vars are set, messages and bookings live in `data/messages.json` and
`data/bookings.json` inside the app folder (git-ignored). Never delete that folder during deploys. Back it up daily with a cron entry:

```bash
0 3 * * * tar czf ~/backups/data-$(date +\%F).tgz -C /path/to/chxndans data
```

</details>

## Open to collaborate

I'm open to **collaborations, open source work, hackathons, freelance projects, internships and
full-time roles**. If you have an idea, let's build it together.

**Want to improve this project?** Bug fixes, new sections and accessibility or performance improvements
are all welcome:

1. Fork the repo and create a branch: `git checkout -b my-improvement`
2. Make your change, then run `npm run lint` and `npm run build`
3. Open a pull request that says what changed and why

For a bigger change, [open an issue](https://github.com/chandanXcoder/chxndans/issues) first so we can
talk it through.

## Contact

[Book a call](https://chxndans.vercel.app/contact/book-call) ·
[Email](mailto:chaandanverma@gmail.com) ·
[LinkedIn](https://www.linkedin.com/in/chandan-verma-5b3b0337b/) ·
[GitHub](https://github.com/chandanXcoder)

## License

Code is released under the [MIT License](LICENSE). Keep the license notice when you reuse it. Photos,
personal content, screenshots, logos and music are not covered by it.
