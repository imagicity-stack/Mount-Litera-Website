# Robotopia 1.0, The AI Expo

The showcase site for Robotopia 1.0, hosted by The Elden Heights School with The Human Side.
Production: **https://robotopia.eldenheights.org**

This folder is a self-contained Next.js 14 app with three pages: Home, `/sponsors` and `/contact`.
It deploys as its **own Vercel project** with Root Directory set to `robotopia`. The main school site
never reads this folder, and this app never reads the school site's files.

---

## 1. Local setup

You need Node.js 18.17 or newer and npm.

```bash
cd robotopia
npm install
cp .env.example .env.local   # fill in the same mail values the school site uses
npm run dev                  # http://localhost:3100
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server on port 3100, so it can run next to the school site on 3000 |
| `npm run build` | Production build |
| `npm run start` | Serves the production build on port 3100 |
| `npm run check:secret` | Scans the build for a leaked event date (see section 3) |

---

## 2. Editing content

**Every word on the site lives in `content/site.ts`.** Hero text, the letter, theme, challenges,
programme, FAQ, partners, sponsor tiers, contact details and form options are all there.
Edit the text inside the quotes, save, commit and push. Vercel redeploys on its own.

Things to know:

- Anything marked `[PLACEHOLDER]` still needs a real value (full list in section 9).
- The contact page **hides** the phone/WhatsApp card and the "How to reach" card while they still
  hold placeholder values, so the live site never shows `+91 00000 00000`.
- The map area shows an "Open in Google Maps" link. Paste a Google Maps embed URL into
  `venue.mapEmbedUrl` (Google Maps → Share → Embed a map → copy only the `src="..."` value) and a
  "Load map" button appears; the map itself only loads when a visitor taps it.
- The sponsor deck button only appears when `public/robotopia-sponsor-deck.pdf` exists. Until then
  the page says the deck is available on request.
- The letter section (`home.letter`) is taken from the poster. To drop it, remove `<Letter />`
  from `app/page.tsx`.
- `content/site.ts` imports `server-only`. Never import it from a file that starts with
  `'use client'`: the build fails on purpose, because that would ship the whole file to browsers.

---

## 3. The secret event date

While the date is hidden, the site says **January 2027** everywhere and the hero shows a
"classified" panel with scrambling digits. Screen readers hear
"Event date to be revealed, January 2027".

**This repository is public.** Anything committed can be read on GitHub before it ever reaches
the website. So while the date is secret, `eventDate` in `content/site.ts` stays **empty**.
Hidden mode does not need it.

### Revealing the date

**To reveal the date, set dateRevealed: true in content/site.ts and redeploy.**

In the same edit, fill in `eventDate` in this exact format (IST):

```ts
eventDate: 'YYYY-MM-DDT09:00:00+05:30',
dateRevealed: true,
```

If `dateRevealed` is `true` and `eventDate` is empty or in the wrong format, the build stops with a
clear error rather than shipping a broken page. After the reveal:

- Each visitor sees a "DECRYPTING..." animation once per browser session, then a live countdown.
- Reduced-motion users get the date and countdown straight away.
- The Event JSON-LD for Google, the FAQ answer, the final call to action, the share images and the
  auto-reply email all switch to the real date by themselves.

### Leak check (run it before every deploy while the date is hidden)

```bash
npm run build
npm run check:secret
```

`check:secret` scans the whole build output (`.next`, apart from the cache) for any day-level
January 2027 date, in numeric or written form, and fails if it finds one. You can also check for
your own strings:

```bash
npm run check:secret -- "some exact text"
```

---

## 4. Swapping logos

| File | Used in |
| --- | --- |
| `public/logos/tehs-header.webp` | Hero presenter strip (dark text, for the light background) |
| `public/logos/tehs-header-light.webp` | Footer (light text, for the dark background) |
| `public/logos/tehs-shield.webp` | Spare shield mark |
| `public/logos/the-human-side.webp` | Hero strip, partners, footer |
| `public/logos/elden-academic-press.webp` | Partners, footer |
| `assets/og/tehs.png`, `assets/og/the-human-side.png` | Share images (WhatsApp, LinkedIn, X previews) |
| `app/icon.png`, `app/apple-icon.png`, `app/favicon.ico`, `public/icon-192.png`, `public/icon-512.png` | Browser and home-screen icons |

Replace a file **with the same name** and redeploy. Keep about the same shape (the header logos are
wide, the icons are square). The share images need **PNG** because the image renderer cannot read WebP.
To add a new partner, put the logo in `public/logos/` and add an entry to `partners` in `content/site.ts`.

---

## 5. Environment variables and email

Robotopia reuses the school site's mailer (`lib/mailer.js` is a copy of the school's) with the
**same provider and the same variable names**. See `.env.example`:

| Variable | Purpose |
| --- | --- |
| `MS_TENANT_ID`, `MS_CLIENT_ID`, `MS_CLIENT_SECRET`, `MS_SENDER` | Microsoft Graph (used when all are set) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | SMTP fallback (used when the MS_* vars are not set) |
| `DEBUG_EMAIL` | Optional. Set to `1` to show the mail error in the API response while debugging |

How the forms send mail:

1. Every enquiry (contact and sponsor) goes **to robotopia@eldenheights.org**, with Reply-To set to
   the visitor, so "Reply" in Outlook answers them directly.
2. The visitor gets an auto-reply with Reply-To set to robotopia@eldenheights.org.
3. Mail is sent **from robotopia@eldenheights.org**. If the mail provider refuses that sender, it
   retries from the school sender (`MS_SENDER` or `SMTP_FROM`), so no enquiry is lost.

To make the robotopia@ sender work on Microsoft 365 (recommended):

- Create `robotopia@eldenheights.org` as a **shared mailbox** (free, no licence) named "Robotopia 1.0".
- If the school's Graph app uses an Application Access Policy, add the new mailbox to the same
  mail-enabled security group as the school sender. Otherwise Graph refuses it and the fallback
  sender is used.

Spam protection: a hidden honeypot field and a 3-second minimum fill time. Bots get a fake "success"
and no mail is sent.

---

## 6. Creating the separate Vercel project

1. Vercel dashboard → **Add New → Project** → import `imagicity-stack/Mount-Litera-Website`
   (the same repository as the school site).
2. **Root Directory: `robotopia`**. Framework preset: Next.js (picked automatically).
3. Leave Build Command, Output Directory and Install Command on their defaults.
4. Settings → General → **Node.js Version**: use the same version as the school site's project.
5. **Environment variables are per project.** The school project's values do NOT carry over.
   Add every variable from section 5 again here, for Production (and Preview if you want forms to
   work on preview links). Copy the values from the school project's settings.
6. Deploy. The Production Branch is `main`, so the live site updates once `feature/robotopia` is
   merged. Pushes to the feature branch get preview links.

---

## 7. Ignored Build Step (both projects)

One push to the repository triggers both Vercel projects. These commands stop each project from
rebuilding when only the other one changed. Vercel skips the build when the command exits `0` and
builds on anything else, so if the command ever errors, it simply builds (safe default).

**Robotopia project:** already set in `robotopia/vercel.json`, nothing to do:

```json
"ignoreCommand": "git diff --quiet HEAD^ HEAD -- ."
```

It runs inside `robotopia/`, so it only builds when something in this folder changed.

**School site project:** add this in the dashboard, Settings → Git → **Ignored Build Step** →
Custom (do not add a `vercel.json` to the school site for this):

```bash
git diff --quiet HEAD^ HEAD -- . ':(exclude)robotopia'
```

It builds when anything outside `robotopia/` changed and skips commits that only touch Robotopia.
If that project already has an Ignored Build Step, merge the two conditions rather than overwriting.

---

## 8. Domain and DNS

1. Robotopia Vercel project → Settings → **Domains** → add `robotopia.eldenheights.org`.
2. At the DNS provider for `eldenheights.org`, add:

   | Type | Name | Value |
   | --- | --- | --- |
   | CNAME | `robotopia` | `cname.vercel-dns.com` |

3. Wait for Vercel to show "Valid Configuration". HTTPS is issued automatically.

If the school domain's DNS is managed by Vercel itself, the record is added for you in step 1.
`metadataBase`, canonical URLs, `sitemap.xml` and `robots.txt` already point to
`https://robotopia.eldenheights.org` (set by `site.url` in `content/site.ts`).

---

## 9. Placeholders still to fill (all in `content/site.ts`)

| What | Where |
| --- | --- |
| Phone number and WhatsApp number | `site.contact.phoneDisplay`, `site.contact.whatsappNumber` |
| Event start time (09:00 IST assumed) | `eventConfig.eventDate` comment, used at reveal |
| Full street address and PIN | `site.venue.full`, `site.venue.pin` |
| Google Maps embed URL and map link | `site.venue.mapEmbedUrl`, `site.venue.mapLinkUrl` |
| Social links (currently the school's) | `site.social` |
| About stats (20+ schools, 200+ students) | `home.about.stats` |
| Programme times | `home.programme.items` |
| Signature title under Dewesh Karan | `home.letter.signatureRole` |
| The Human Side website | `partners` → The Human Side `url` |
| Sponsor audience numbers (20+, 200+, 2000+) | `sponsors.why.audience` |
| Sponsor tier amounts and benefits | `sponsors.tiers` |
| Sponsor deck PDF | add `public/robotopia-sponsor-deck.pdf` |
| Directions (distances and landmarks) | `contactPage.howToReach.routes` |

Search the file for `[PLACEHOLDER` to find each one.

---

## 10. Performance and accessibility notes

- Only the hero uses a canvas. It loads after the page is idle, pauses when off screen, runs a
  lighter version on low-end devices (4 or fewer CPU cores, or Data Saver on) and is skipped
  completely for `prefers-reduced-motion`.
- The Google Map loads only when the visitor clicks it.
- All text colour pairs pass WCAG AA contrast. Every form field has a label, errors are announced,
  and the first invalid field gets focus.
