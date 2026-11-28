// Connection to the KINTHING Supabase project.
// The publishable key is meant to be public: Row Level Security in Supabase
// only lets visitors read published events/partners and add sign-ups.
// You can override both values with Vercel environment variables.
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://gnxqgonkgilkyjqxxzee.supabase.co";
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_lFBo0JCqKkV0vT4vrT_Cog_VFopsTd6";

/** Adds one row to a Supabase table through the REST API. Throws if it fails. */
export async function insertRow(table: "signups" | "event_notifications", row: Record<string, unknown>) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_KEY,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify(row),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Supabase ${res.status}: ${detail}`);
  }
}
