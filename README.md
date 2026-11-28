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

## Data (Supabase)

Project **Kinthing** on Supabase. Edit content in Supabase → Table Editor; the site picks up changes within a minute.

| Table                  | Used by                      | Public access            |
| ---------------------- | ---------------------------- | ------------------------ |
| `events`               | `/events` list               | read (rows with `published = true`) |
| `partners`             | `/map` pins and list         | read (rows with `published = true`) |
| `signups`              | "Join the pilot" form        | insert only              |
| `event_notifications`  | "Get notified" form          | insert only              |

- Client: `lib/supabase.ts` (URL + publishable key; override with the env vars in `.env.example`)
- Reads: `lib/queries.ts` (falls back to `lib/data.ts` if Supabase is unreachable)
- Form writes: `app/actions.ts` (server actions)

## Analytics (PostHog)

`instrumentation-client.ts` starts PostHog in the browser (page views, clicks, form submits).
In Vercel → Settings → Environment Variables, add `NEXT_PUBLIC_POSTHOG_KEY` (Project API key, `phc_…`)
and, for an EU project, `NEXT_PUBLIC_POSTHOG_HOST=https://eu.i.posthog.com`, then redeploy.
Without the key, analytics stay off.

## Still to fill in

- `[DATE]`, `[VENUE]`, `[PRICE]` for the first event, and Pro / Premium prices
- `한국어` and `Log in` links in the header are placeholders
