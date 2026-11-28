"use client";

import { useState, type FormEvent } from "react";
import posthog from "posthog-js";
import { insertRow } from "@/lib/supabase";

const ROLES = [
  { id: "creator", label: "Kin Creator", text: "I organize events" },
  { id: "member", label: "Kin Member", text: "I join activities" },
  { id: "partner", label: "Kin Partner", text: "I host or provide" },
];

type Props = {
  /** "join" = pilot waitlist with roles; "notify" = first-event alert */
  variant?: "join" | "notify";
  dark?: boolean;
};

export default function JoinForm({ variant = "join", dark = false }: Props) {
  const [roles, setRoles] = useState<Record<string, boolean>>({ creator: true });
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const toggle = (id: string) => {
    const next = { ...roles, [id]: !roles[id] };
    if (Object.values(next).some(Boolean)) setRoles(next);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError("");
    try {
      if (variant === "join") {
        await insertRow("signups", { email: email.trim(), roles: Object.keys(roles).filter((r) => roles[r]) });
      } else {
        await insertRow("event_notifications", { email: email.trim(), event_id: "k-fashion" });
      }
      const selectedRoles = Object.keys(roles).filter((role) => roles[role]);
      posthog.capture(variant === "join" ? "pilot_signup_completed" : "event_notification_requested", variant === "join" ? {
        selected_roles: selectedRoles,
      } : undefined);
      posthog.logger.info("lead form submitted", {
        form_variant: variant,
        selected_roles: variant === "join" ? selectedRoles : [],
      });
      setSent(true);
    } catch (err) {
      console.error(err);
      setError("Something went wrong — please try again in a moment.");
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div className={`rounded-3xl p-6 ${dark ? "bg-white text-ink" : "bg-kin text-white"}`} role="status">
        <p className="font-display text-2xl">{variant === "join" ? "You’re on the list!" : "We’ll let you know!"}</p>
        <p className={`mt-1 ${dark ? "text-muted" : "text-soft"}`}>
          {variant === "join" ? "We’ll contact you before the December pilot in Seoul." : "You’ll get the date, venue and tickets as soon as they open."}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      {variant === "join" && (
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 font-extrabold">I want to be… (choose one or more)</legend>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {ROLES.map((r) => {
              const on = !!roles[r.id];
              return (
                <button
                  key={r.id}
                  type="button"
                  role="checkbox"
                  aria-checked={on}
                  onClick={() => toggle(r.id)}
                  className={`flex min-h-[88px] flex-col gap-1 rounded-2xl border-2 p-3 text-left ${on ? "border-kin bg-kin text-white" : "border-soft bg-white text-ink"}`}
                >
                  <span className={`flex h-5 w-5 items-center justify-center rounded-md text-xs font-black ${on ? "bg-white text-kin" : "border-2 border-lilac"}`}>{on ? "✓" : ""}</span>
                  <span className="font-extrabold">{r.label}</span>
                  <span className={`text-xs ${on ? "text-soft" : "text-muted"}`}>{r.text}</span>
                </button>
              );
            })}
          </div>
        </fieldset>
      )}
      <div className="flex flex-wrap gap-2">
        <label htmlFor={`email-${variant}`} className="sr-only">
          Email address
        </label>
        <input
          id={`email-${variant}`}
          type="email"
          required
          placeholder="Your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="min-h-12 min-w-0 flex-1 rounded-full border-2 border-soft bg-white px-5 text-ink outline-none focus:border-kin"
        />
        <button type="submit" disabled={sending} className={`btn disabled:opacity-60 ${dark ? "bg-lilac text-ink hover:bg-white" : "btn-dark"}`}>
          {sending ? "Sending…" : variant === "join" ? "Join the pilot" : "Notify me"}
        </button>
      </div>
      {error && (
        <p role="alert" className={`text-sm font-bold ${dark ? "text-orchid" : "text-[#b42318]"}`}>
          {error}
        </p>
      )}
    </form>
  );
}
