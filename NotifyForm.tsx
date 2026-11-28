"use client";

import { useState, useTransition, type FormEvent } from "react";
import { notifyMe } from "@/app/actions";

export function NotifyForm({ eventId }: { eventId: string }) {
  const [status, setStatus] = useState<"idle" | "done" | string>("idle");
  const [pending, startTransition] = useTransition();

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(async () => {
      const res = await notifyMe(data);
      setStatus(res.ok ? "done" : res.error);
    });
  }

  if (status === "done") {
    return (
      <p role="status" className="mt-2 rounded-full bg-kin-deep px-5 py-3 text-[15px] font-extrabold">
        Thanks — we’ll email you when tickets open.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="mt-2 flex max-w-[520px] flex-wrap gap-2">
      <label htmlFor="notifyEm" className="basis-full text-sm font-extrabold text-lilac-soft">Get notified when tickets open</label>
      <input type="hidden" name="eventId" value={eventId} />
      <input id="notifyEm" name="email" type="email" required placeholder="Your email" className="min-w-0 flex-[1_1_240px] rounded-full bg-mist px-4.5 py-3 text-[15px] text-ink" />
      <button type="submit" disabled={pending} className="btn-lilac min-h-11.5 disabled:opacity-60">
        {pending ? "Saving…" : "Notify me"}
      </button>
      {status !== "idle" && (
        <p role="alert" className="basis-full text-sm font-bold text-orchid">{status}</p>
      )}
    </form>
  );
}
