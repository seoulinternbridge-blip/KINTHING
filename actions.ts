"use server";

import { supabase } from "@/lib/supabase";

export type FormResult = { ok: true } | { ok: false; error: string };

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const ROLES = ["creator", "member", "partner"] as const;

/** "Join the pilot" form (/about). */
export async function joinPilot(formData: FormData): Promise<FormResult> {
  const role = String(formData.get("role") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const message = String(formData.get("message") ?? "").trim();

  if (!ROLES.includes(role as (typeof ROLES)[number])) return { ok: false, error: "Please choose who you are." };
  if (!name || name.length > 200) return { ok: false, error: "Please enter your name." };
  if (!EMAIL_RE.test(email) || email.length > 320) return { ok: false, error: "Please enter a valid email address." };
  if (message.length > 2000) return { ok: false, error: "Your message is too long (2,000 characters max)." };

  const { error } = await supabase.from("signups").insert({ role, name, email, message: message || null });
  if (error) {
    console.error("Supabase signups:", error.message);
    return { ok: false, error: "We couldn't save your details. Please try again in a moment." };
  }
  return { ok: true };
}

/** "Get notified when tickets open" form (/events). */
export async function notifyMe(formData: FormData): Promise<FormResult> {
  const eventId = String(formData.get("eventId") ?? "");
  const email = String(formData.get("email") ?? "").trim().toLowerCase();

  if (!eventId) return { ok: false, error: "Missing event." };
  if (!EMAIL_RE.test(email) || email.length > 320) return { ok: false, error: "Please enter a valid email address." };

  const { error } = await supabase.from("event_notifications").insert({ event_id: eventId, email });
  // 23505 = already on the list for this event: treat as success.
  if (error && error.code !== "23505") {
    console.error("Supabase event_notifications:", error.message);
    return { ok: false, error: "We couldn't save your email. Please try again in a moment." };
  }
  return { ok: true };
}
