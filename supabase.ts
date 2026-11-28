import { createClient } from "@supabase/supabase-js";

// The publishable key is meant to be public: what it can do is limited by the
// Row Level Security policies in Supabase (read events/partners, submit forms).
// Override both values with environment variables in Vercel if they change.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://gnxqgonkgilkyjqxxzee.supabase.co";
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "sb_publishable_lFBo0JCqKkV0vT4vrT_Cog_VFopsTd6";

export const supabase = createClient(url, key, {
  auth: { persistSession: false },
});
