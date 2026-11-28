// PostHog analytics. Next.js runs this file in the browser before the page starts.
// The Project API key ("phc_…") is public by design. It can be overridden with
// NEXT_PUBLIC_POSTHOG_KEY in Vercel → Settings → Environment Variables.
import posthog from "posthog-js";

const key = process.env.NEXT_PUBLIC_POSTHOG_KEY || "phc_kSsCvcrNfEzdAxq3ywQfQRVi3NU6K3fdttecMnzmRtEZ";

if (key) {
  posthog.init(key, {
    // EU projects: set NEXT_PUBLIC_POSTHOG_HOST=https://eu.i.posthog.com
    api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com",
    // Page views on every route change, page leaves, clicks and form submits.
    defaults: "2025-05-24",
    person_profiles: "identified_only",
  });
}
