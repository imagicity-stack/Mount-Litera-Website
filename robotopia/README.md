# Robotopia 1.0, The AI Expo

Showcase site for Robotopia 1.0, hosted by The Elden Heights School.
Production: **https://robotopia.eldenheights.org**

This folder is a fully self-contained Next.js app. It is deployed as a **separate
Vercel project** with Root Directory = `robotopia`. Nothing here touches the main
school website, and the school site's build never reads this folder.

> Status: work in progress (hero, navbar and footer built). The full deployment
> guide (Vercel project, env vars, Ignored Build Step, DNS) is added at the end.

## Local setup

```bash
cd robotopia
npm install
cp .env.example .env.local   # fill in the same mail values as the school site
npm run dev                  # http://localhost:3100
```

## Editing content

All text, partners, sponsor tiers, contact details, FAQ and timeline live in
**`content/site.ts`**. Edit the words inside the quotes and redeploy. Anything
marked `[PLACEHOLDER]` still needs a real value.

## The secret event date

While the date is hidden, the site shows **January 2027** everywhere and the hero
shows a "classified" panel with scrambling digits.

**This repository is public.** Anything typed into the code can be read on GitHub,
even before it appears on the website. So while the date is secret,
`eventDate` in `content/site.ts` stays **empty**. The hidden mode does not need it.

**To reveal the date, set `dateRevealed: true` in content/site.ts and redeploy.**
In the same edit, fill in `eventDate` in this format: `'YYYY-MM-DDT09:00:00+05:30'`.
If `dateRevealed` is true and `eventDate` is empty or malformed, the build stops
with a clear error instead of shipping a broken page.

Once revealed: a one-time "DECRYPTING..." animation per visit, then a live countdown.

### Leak check

```bash
npm run build
npm run check:secret
```

`check:secret` scans the whole build output (`.next`) for any day-level
January 2027 date pattern and fails if it finds one. `content/site.ts` is also
marked `server-only`: if any browser component ever imports it, the build fails.
