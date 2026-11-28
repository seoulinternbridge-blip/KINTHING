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

Requires Node.js 18.18+ (20 LTS recommended). Next.js is pinned to a patched 15.5.x release (CVE-2025-66478).

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Where things live

- `app/globals.css` — brand colours and fonts (`@theme`), button/chip utilities
- `app/layout.tsx` — fonts (Paytone One, Nunito via `next/font`), header + footer
- `components/` — `SiteHeader`, `SiteFooter`, and the interactive pieces (`IdeaBox`, `EventList`, `PartnerMap`, `EarningsCalculator`, `JoinForm`, `FirstEvent`, `KinAI`, `Roles`)
- `lib/data.ts` — events and partner data (edit here)
- `public/` — logo, photos, demo video

## Still to fill in

- `[DATE]`, `[VENUE]`, `[PRICE]` for the first event, and Pro / Premium prices
- The join and notify forms don't send anything yet (see `TODO` in `components/JoinForm.tsx`)
- `한국어` and `Log in` in the header are placeholders (Korean version and Kakao / Apple / Google / email login come next)
- Partners on the map and the two `EXAMPLE` events in `lib/data.ts` are samples — replace them with real pilot data
