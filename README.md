# KINTHING — website

Next.js (App Router) + Tailwind CSS v4 version of the KINTHING "soft & bold" design.

## Pages

| Route     | Content                                                        |
| --------- | -------------------------------------------------------------- |
| `/`       | Hero, idea box (live brief), three ways to be Kin, demo video, first event, pilot CTA |
| `/events` | Event list with filters + favourites, first event detail, notify form |
| `/map`    | Illustrative Seoul partner map with filters, partner list, partner CTA |
| `/create` | Five steps, Kin AI, earnings calculator, plans                 |
| `/about`  | Mission, Meet the Kin, values, "Join the pilot" form           |

## Run it

Requires Node.js 18.18+ (20 LTS recommended).

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Where things live

- `app/globals.css` — brand colours and fonts (`@theme`), button/chip utilities
- `app/layout.tsx` — fonts (Paytone One, Nunito via `next/font`), header + footer
- `components/` — `SiteHeader`, `SiteFooter`, and the interactive pieces (`IdeaBox`, `EventList`, `PartnerMap`, `EarningsCalculator`, `JoinForm`, `FirstEvent`)
- `lib/data.ts` — events and partner data (edit here)
- `public/` — logo, photos, demo video

## Still to fill in

- `[DATE]`, `[VENUE]`, `[PRICE]` for the first event, and Pro / Premium prices
- The join and notify forms don't send anything yet (see `TODO` in `components/JoinForm.tsx`)
- `한국어` and `Log in` links in the header are placeholders
