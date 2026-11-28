"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { EventCategory, KinEvent } from "@/lib/data";
import { HeartIcon } from "./Icons";

const FILTERS: { id: "all" | EventCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "workshop", label: "Workshops" },
  { id: "talk", label: "Talks" },
  { id: "social", label: "Socials" },
];

export function EventFilters({ value, onChange }: { value: string; onChange: (v: "all" | EventCategory) => void }) {
  return (
    <div role="group" aria-label="Filter events" className="flex flex-wrap gap-2">
      {FILTERS.map((f) => (
        <button
          key={f.id}
          type="button"
          aria-pressed={value === f.id}
          onClick={() => onChange(f.id)}
          className={`chip ${value === f.id ? "bg-ink text-white" : "bg-mist text-ink hover:bg-white"}`}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}

export function EventList({ events }: { events: KinEvent[] }) {
  const [filter, setFilter] = useState<"all" | EventCategory>("all");
  const [favs, setFavs] = useState<Record<string, boolean>>({});
  const shown = events.filter((e) => filter === "all" || e.categories.includes(filter));

  return (
    <>
      <section className="bg-lilac pt-6 pb-24">
        <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-6 px-4 md:px-8">
          <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-3.5">
            <span className="eyebrow text-kin-deep">EVENTS IN SEOUL</span>
            <h1 className="font-display text-[clamp(48px,7vw,88px)] leading-[0.95] font-normal">
              Happening <span className="text-mist">soon</span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed">
              Small-group activities, made by locals — workshops, talks and socials for locals and internationals.
            </p>
          </div>
          <EventFilters value={filter} onChange={setFilter} />
        </div>
      </section>

      <section aria-label="Event list" className="relative mx-auto -mt-12 max-w-7xl px-4 pb-18 md:px-8">
        <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-5">
          {shown.map((e) => (
            <article key={e.id} className="flex flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_16px_40px_rgba(42,17,69,0.08)]">
              <div className="relative h-[190px]" style={{ background: e.color ?? "#C9B3F2" }}>
                {e.image && <Image src={e.image} alt="" fill sizes="(min-width: 1024px) 400px, 100vw" className="object-cover" />}
                <span className="absolute top-3.5 left-3.5 rounded-full bg-white px-2.5 py-1 text-xs font-extrabold">{e.date}</span>
                {e.example && (
                  <span className="absolute bottom-3.5 left-3.5 rounded-full bg-mist px-2.5 py-1 text-[11px] font-extrabold tracking-[0.08em]">EXAMPLE</span>
                )}
                <button
                  type="button"
                  aria-pressed={!!favs[e.id]}
                  aria-label={`Save ${e.title}`}
                  onClick={() => setFavs((f) => ({ ...f, [e.id]: !f[e.id] }))}
                  className="absolute top-3 right-3 flex size-11 cursor-pointer items-center justify-center rounded-full bg-white"
                >
                  <HeartIcon filled={!!favs[e.id]} />
                </button>
              </div>
              <div className="flex flex-1 flex-col gap-2 px-5.5 pt-5 pb-6">
                <span className="text-xs font-extrabold tracking-[0.06em] text-kin">{e.label}</span>
                <h2 className="font-display text-2xl leading-[1.1] font-normal">{e.title}</h2>
                <p className="text-sm text-muted">{e.meta}</p>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-lilac-soft">
                  <div className="h-full rounded-full bg-kin" style={{ width: `${e.fill}%` }} />
                </div>
                <div className="mt-auto flex items-center justify-between pt-2">
                  <span className="text-[13px] font-bold text-subtle">{e.seats}</span>
                  <span className="font-display text-xl">{e.price}</span>
                </div>
              </div>
            </article>
          ))}
          <Link href="/create" className="flex min-h-[360px] flex-col justify-between gap-4 rounded-[28px] bg-ink p-8 text-white no-underline hover:text-white">
            <span className="font-display text-4xl leading-[1.05]">Your idea next?</span>
            <span className="text-base leading-normal text-lilac-soft">Create your event in minutes — free during the pilot.</span>
            <span className="btn-lilac self-start">Create →</span>
          </Link>
        </div>
        <p className="mt-4 text-[13px] text-subtle">Events marked “Example” show what KINTHING activities can look like.</p>
      </section>
    </>
  );
}
