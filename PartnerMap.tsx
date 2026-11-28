"use client";

import Link from "next/link";
import { useState } from "react";
import { partnerCategoryNames, type Partner, type PartnerCategory } from "@/lib/data";

const FILTERS: { id: "all" | PartnerCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "cafe", label: "Cafés" },
  { id: "studio", label: "Studios" },
  { id: "space", label: "Spaces" },
  { id: "service", label: "Services" },
];

const DISTRICTS = [
  { label: "MAPO · HONGDAE", x: 8, y: 24 },
  { label: "JONGNO", x: 36, y: 9 },
  { label: "YONGSAN · ITAEWON", x: 33, y: 64 },
  { label: "SEONGDONG · SEONGSU", x: 70, y: 58 },
  { label: "GANGNAM", x: 57, y: 88 },
];

export function PartnerMap({ partners }: { partners: Partner[] }) {
  const [cat, setCat] = useState<"all" | PartnerCategory>("all");
  const [selected, setSelected] = useState(1);

  const filtered = partners.map((p, i) => ({ p, i })).filter(({ p }) => cat === "all" || p.category === cat);
  const visible = filtered.length ? filtered : partners.map((p, i) => ({ p, i }));
  const sel = visible.some((v) => v.i === selected) ? selected : visible[0].i;
  const sp = partners[sel];

  return (
    <>
      <section className="bg-lilac pt-6 pb-14">
        <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-6 px-4 md:px-8">
          <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-3.5">
            <span className="eyebrow text-kin-deep">KIN PARTNERS</span>
            <h1 className="font-display text-[clamp(48px,7vw,88px)] leading-[0.95] font-normal">
              Find your place <span className="text-mist">in Seoul</span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed">Cafés, studios, spaces and services ready to host your idea.</p>
          </div>
          <div role="group" aria-label="Filter partners" className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={cat === f.id}
                onClick={() => setCat(f.id)}
                className={`chip ${cat === f.id ? "bg-ink text-white" : "bg-mist text-ink hover:bg-white"}`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Map" className="mx-auto max-w-7xl px-4 pt-10 pb-18 md:px-8">
        <div className="flex flex-wrap items-stretch gap-5">
          <div className="relative h-[460px] min-w-0 flex-[999_1_600px] overflow-hidden rounded-[32px] bg-lilac-soft md:h-[620px]">
            <svg viewBox="0 0 1000 560" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 size-full">
              <path d="M0 330 C 120 300, 200 360, 320 380 S 480 330, 560 350 S 700 310, 800 330 S 930 300, 1000 290 L 1000 336 C 930 346, 860 376, 800 378 S 690 358, 560 398 S 420 378, 320 426 S 120 346, 0 378 Z" fill="#F6F1FD" />
              <path d="M600 0 C 620 120, 640 220, 690 330" stroke="#F6F1FD" strokeWidth="12" fill="none" />
            </svg>
            {DISTRICTS.map((d) => (
              <span key={d.label} aria-hidden="true" className="absolute font-display text-xs text-map-label md:text-[15px]" style={{ left: `${d.x}%`, top: `${d.y}%` }}>
                {d.label}
              </span>
            ))}
            <span aria-hidden="true" className="absolute top-[69%] left-[18%] font-display text-xs tracking-[0.06em] text-white md:text-[15px]">HAN RIVER</span>
            {visible.map(({ p, i }) => {
              const on = i === sel;
              return (
                <button
                  key={p.name}
                  type="button"
                  aria-label={p.name}
                  aria-pressed={on}
                  onClick={() => setSelected(i)}
                  className={`absolute flex -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-3 border-white font-display text-white shadow-[0_8px_18px_rgba(42,17,69,0.25)] transition-all ${on ? "z-10 size-14 bg-kin text-xl" : "size-11 bg-ink text-[15px]"}`}
                  style={{ left: `${p.x}%`, top: `${p.y}%` }}
                >
                  {i + 1}
                </button>
              );
            })}
            <span className="absolute bottom-4 left-4.5 rounded-full bg-mist px-3 py-1 text-xs font-bold text-muted">Sample partners · illustrative map</span>
          </div>

          <aside className="flex min-w-0 flex-[1_1_320px] flex-col gap-3.5">
            <div className="flex flex-1 flex-col gap-3 rounded-[28px] bg-white p-7" aria-live="polite">
              <span className="self-start rounded-full bg-lilac px-3 py-1 text-xs font-extrabold">
                {partnerCategoryNames[sp.category]} · {sp.area}
              </span>
              <h2 className="font-display text-[32px] leading-[1.08] font-normal">{sp.name}</h2>
              <p className="text-[15px] leading-relaxed text-muted">{sp.description}</p>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-mist px-3 py-1.5 text-[13px] font-extrabold">{sp.capacity ? `Up to ${sp.capacity} people` : "Service"}</span>
                <span className="rounded-full bg-mist px-3 py-1.5 text-[13px] font-extrabold">{sp.privateRoom ? "Private room" : "On request"}</span>
              </div>
              <Link href="/create" className="btn-dark mt-auto self-start">Request availability →</Link>
            </div>
            <div className="flex items-center justify-between rounded-[28px] bg-kin px-6.5 py-5 font-extrabold text-white">
              <span>Showing</span>
              <span className="font-display text-[22px]">{visible.length} partners</span>
            </div>
          </aside>
        </div>

        <h2 className="mt-12 mb-4.5 font-display text-[32px] font-normal">All partners</h2>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-3.5">
          {visible.map(({ p, i }) => {
            const on = i === sel;
            return (
              <button
                key={p.name}
                type="button"
                aria-pressed={on}
                onClick={() => setSelected(i)}
                className={`flex min-h-18 cursor-pointer items-center gap-3 rounded-[20px] border-2 px-4.5 py-4 text-left ${on ? "border-kin bg-lilac-soft" : "border-transparent bg-white hover:border-lilac"}`}
              >
                <span className="w-8 flex-none font-display text-[22px] text-kin">{i + 1}</span>
                <span className="flex flex-col gap-0.5">
                  <span className="text-[15px] font-extrabold">{p.name}</span>
                  <span className="text-[13px] text-muted">{partnerCategoryNames[p.category]} · {p.area}</span>
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );
}
