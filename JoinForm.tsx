"use client";

import Image from "next/image";
import { useState, useTransition, type FormEvent } from "react";
import { joinPilot } from "@/app/actions";

const ROLES = [
  { id: "creator", label: "Kin Creator", bg: "bg-lilac", msg: "Your idea (optional)" },
  { id: "member", label: "Kin Member", bg: "bg-orchid", msg: "What would you like to join? (optional)" },
  { id: "partner", label: "Kin Partner", bg: "bg-peri", msg: "Your venue or service (optional)" },
] as const;

type RoleId = (typeof ROLES)[number]["id"];

export function JoinForm() {
  const [role, setRole] = useState<RoleId>("creator");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const current = ROLES.find((r) => r.id === role)!;

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setError(null);
    startTransition(async () => {
      const res = await joinPilot(data); // saved in Supabase → table "signups"
      if (res.ok) {
        form.reset();
        setSent(true);
      } else {
        setError(res.error);
      }
    });
  }

  if (sent) {
    return (
      <div className="flex flex-col items-start gap-3 rounded-[28px] bg-mist p-9" role="status">
        <Image src="/images/logo-mark.png" alt="" width={56} height={56} />
        <p className="font-display text-3xl">Thanks — you’re on the list!</p>
        <p className="text-base text-muted">We’ll write to you as a {current.label} soon.</p>
        <button type="button" onClick={() => setSent(false)} className="chip bg-lilac-soft text-ink">Send another</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <fieldset className="flex flex-col gap-2.5">
        <legend className="mb-2.5 text-sm font-extrabold">I am a…</legend>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] gap-2.5">
          {ROLES.map((r) => (
            <button
              key={r.id}
              type="button"
              aria-pressed={role === r.id}
              onClick={() => setRole(r.id)}
              className={`min-h-14 cursor-pointer rounded-[18px] border-3 p-3.5 text-left font-display text-[17px] ${r.bg} ${role === r.id ? "border-ink" : "border-transparent"}`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="jName" className="text-sm font-extrabold">Name</label>
          <input id="jName" name="name" type="text" autoComplete="name" required className="field" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="jEmail" className="text-sm font-extrabold">Email</label>
          <input id="jEmail" name="email" type="email" autoComplete="email" required className="field" />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="jMsg" className="text-sm font-extrabold">{current.msg}</label>
        <textarea id="jMsg" name="message" rows={3} className="field resize-y" />
      </div>
      <input type="hidden" name="role" value={role} />
      {error && <p role="alert" className="text-sm font-bold text-[#B3261E]">{error}</p>}
      <button type="submit" disabled={pending} className="btn-dark min-h-12.5 self-start px-6.5 text-[15px] disabled:opacity-60">
        {pending ? "Sending…" : "Join the pilot →"}
      </button>
    </form>
  );
}
