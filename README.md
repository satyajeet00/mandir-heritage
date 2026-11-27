# Pratiayodhya Shri Kshetra Ram-mal — Temple Website

Bilingual (मराठी / English) single-page site for Sadguru Yashwant Baba Tapobhumi, Unchakhadak.
Built with Next.js 16, React 19 and Tailwind CSS 4.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Editing content

All text lives in `src/data/mandirContent.json`, with every string as `{ "mr": "...", "en": "..." }`.
Sections map to top-level keys: `temple`, `hero`, `history`, `architecture`, `gallery`,
`darshan`, `utsavs`, `dengi` (UPI, bank, WhatsApp), `visitorGuide`, `footer`, `aartis`.

Images are in `public/images/`. The UPI QR (`public/images/upi-qr.svg`) must be regenerated
whenever the UPI ID changes.

> Next.js here has breaking changes from older versions — see `AGENTS.md` and
> `node_modules/next/dist/docs/` before changing framework-level code.

## Before going live

The repo currently holds **dummy** donation, contact and visit data so the design can be reviewed.
`npm run check:launch` lists everything that still needs replacing and exits non-zero until done:

1. `src/data/mandirContent.json` → `dengi` (UPI ID, bank, account no., IFSC, PTR no., WhatsApp), `temple.phone`/`email`, and the `visitorGuide.plan` text (remove "(sample info)" and the `XX` distances).
2. Regenerate the QR: `node scripts/make-qr.mjs`, then scan it with a real UPI app and confirm the payee name.
3. Site URL (used for metadata, sitemap, robots, JSON-LD): on Vercel it defaults to the project's custom domain, or `rammal.vercel.app` until one is added (see `src/data/site.ts`). Set `NEXT_PUBLIC_SITE_URL` only to override it.
4. Replace `public/images/drone-shot-pravara.jpg` with a wide landscape aerial photo, then `node scripts/make-og.mjs` to refresh the share image.
5. Opening hours are 5:00 AM – 9:00 PM: keep `hero.liveStatus`, `hero.deityCard.hours` and the JSON-LD in `src/app/layout.tsx` in sync if they change.

## When the new photos arrive

- **Bell tile:** the "Sacred Bell" tile and its filter pill are removed until a bell photo exists (the
  `bell` category type is kept). To bring it back: add this item to `gallery` in `mandirContent.json`
  (set `src` to the new photo in `public/images/`) and re-add the `{ key: "bell", label: ... }` entry to
  `categories` in `src/components/DrishyaGallery.tsx`.

```json
{
  "id": "gallery-bell",
  "category": "bell",
  "title": { "mr": "शापमुक्तीची ऐतिहासिक महाघंटा व आश्रम विहंगम दृश्य", "en": "Historic Great Bell of Redemption & Ashram Vista" },
  "alt": { "mr": "आश्रमातील ऐतिहासिक महाघंटा व परिसर", "en": "Historic bronze bell and sacred surroundings" },
  "src": "/images/<bell-photo>.jpg",
  "tag": { "mr": "ऐतिहासिक महाघंटा", "en": "Sacred Bell" }
}
```
- **Hero photo:** replace `public/images/drone-shot-pravara.jpg` (or change `hero.posterSrc`), then run
  `node scripts/make-og.mjs` to refresh the share image.

## Festival dates (yearly)

Each festival in `utsavs.list` has an optional `nextDate` (`"YYYY-MM-DD"`, Gregorian). Fill it in when the
year's date is known: the soonest date on or after today gets a "पुढील उत्सव / Next" badge, and the date is
shown on the card in the visitor's language. Leave it empty (or let it pass) and nothing extra is shown.
