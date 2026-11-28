"use client";

import Link from "next/link";
import { useState } from "react";
import posthog from "posthog-js";
import { eventCategories, events, type EventCategory } from "@/lib/data";
import { HeartIcon } from "./Icons";

export default function EventList({ title = true }: { title?: boolean }) {
  const [cat, setCat] = useState<EventCategory | "all">("all");
  const [favs, setFavs] = useState<Record<string, boolean>>({});
  const shown = events.filter((e) => cat === "all" || e.categories.includes(cat));

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-5">
        {title ? (
          <div className="flex flex-col gap-2">
            <h2 className="font-display text-4xl leading-none sm:text-5xl">
              Happening <span className="text-kin">soon</span>
            </h2>
            <p className="text-muted">Small-group activities, made by locals, in Seoul.</p>
          </div>
        ) : (
          <span />
        )}
        <div role="group" aria-label="Filter events" className="flex flex-wrap gap-2">
          {eventCategories.map((c) => (
            <button key={c.id} type="button" className="chip" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4">
        {shown.map((e) => {
          const isSaved = !!favs[e.id];

          return (
          <article key={e.id} className="lift flex w-[300px] shrink-0 snap-start flex-col overflow-hidden rounded-[28px] bg-white">
            <div className="relative h-[170px]" style={{ background: e.color }}>
              {e.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={e.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
              )}
              <span className="absolute left-3.5 top-3.5 rounded-full bg-white px-2.5 py-1 text-xs font-extrabold">{e.date}</span>
              {e.example && (
                <span className="absolute bottom-3.5 left-3.5 rounded-full bg-ink px-2.5 py-1 text-[11px] font-extrabold tracking-[0.08em] text-white">EXAMPLE</span>
              )}
              <button
                type="button"
                aria-label={`Save ${e.title}`}
                aria-pressed={isSaved}
                onClick={() => {
                  if (!isSaved) {
                    posthog.capture("event_saved", { event_category: e.categoryLabel });
                    posthog.logger.info("event saved", { event_category: e.categoryLabel });
                  }
                  setFavs((f) => ({ ...f, [e.id]: !f[e.id] }));
                }} 
                className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-white"
              >
                <HeartIcon filled={isSaved} />
              </button>
            </div>
            <div className="flex flex-1 flex-col gap-2 px-5 pb-6 pt-4">
              <span className="text-xs font-extrabold tracking-[0.06em] text-kin">{e.categoryLabel}</span>
              <h3 className="font-display text-[22px] leading-tight">{e.title}</h3>
              <p className="text-sm text-muted">{e.meta}</p>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-soft">
                <div className="h-full rounded-full bg-kin" style={{ width: `${e.fill}%` }} />
              </div>
              <div className="mt-auto flex items-center justify-between pt-1.5">
                <span className="text-[13px] font-bold text-muted">{e.seatsLabel}</span>
                <span className="font-display text-xl">{e.price}</span>
              </div>
            </div>
          </article>
          );
        })}
        <Link href="/create" className="lift flex w-[260px] shrink-0 snap-start flex-col justify-between gap-4 rounded-[28px] bg-ink p-7 text-white">
          <span className="font-display text-[32px] leading-tight">Your idea next?</span>
          <span className="text-[15px] leading-relaxed text-soft">Create your event in minutes — free during the pilot.</span>
          <span className="self-start rounded-full bg-lilac px-4 py-2.5 text-sm font-extrabold text-ink">Create →</span>
        </Link>
      </div>
    </div>
  );
}
