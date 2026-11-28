"use client";

import { useMemo, useState } from "react";
import posthog from "posthog-js";
import { mapAreas, partnerKinds, partners, type PartnerKind } from "@/lib/data";

const SIZES = [0, 6, 10, 20];
const KIND_LABEL: Record<PartnerKind, string> = { cafe: "Café", studio: "Studio", space: "Space", service: "Service" };

export default function PartnerMap() {
  const [kind, setKind] = useState<PartnerKind | "all">("all");
  const [size, setSize] = useState(0);
  const [room, setRoom] = useState(false);
  const [workshop, setWorkshop] = useState(false);
  const [selected, setSelected] = useState(2);
  const [requested, setRequested] = useState<Record<number, boolean>>({});

  const visible = useMemo(
    () =>
      partners.filter(
        (p) => (kind === "all" || p.kind === kind) && (!size || p.capacity >= size) && (!room || p.privateRoom) && (!workshop || p.workshop),
      ),
    [kind, size, room, workshop],
  );
  const sel = visible.find((p) => p.id === selected) ?? visible[0];

  const preset = () => {
    setKind("cafe");
    setSize(10);
    setRoom(true);
    setWorkshop(true);
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3 rounded-3xl bg-white p-5">
        <button type="button" onClick={preset} className="btn btn-dark self-start">
          Try: café with a private room for a 10-person workshop
        </button>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <div role="group" aria-label="Type" className="flex flex-wrap items-center gap-2">
            <span className="text-[13px] font-extrabold text-muted">Type</span>
            {partnerKinds.map((k) => (
              <button key={k.id} type="button" className="chip" aria-pressed={kind === k.id} onClick={() => setKind(k.id)}>
                {k.label}
              </button>
            ))}
          </div>
          <div role="group" aria-label="Group size" className="flex flex-wrap items-center gap-2">
            <span className="text-[13px] font-extrabold text-muted">Group</span>
            {SIZES.map((n) => (
              <button key={n} type="button" className="chip" aria-pressed={size === n} onClick={() => setSize(n)}>
                {n ? `${n}+` : "Any"}
              </button>
            ))}
          </div>
          <button type="button" className="chip" aria-pressed={room} onClick={() => setRoom((v) => !v)}>
            Private room
          </button>
          <button type="button" className="chip" aria-pressed={workshop} onClick={() => setWorkshop((v) => !v)}>
            Workshop-friendly
          </button>
        </div>
        <p className="font-extrabold text-kin" aria-live="polite">
          {visible.length} {visible.length === 1 ? "partner matches" : "partners match"}
        </p>
      </div>

      <div className="flex flex-wrap items-stretch gap-5">
        <div className="relative h-[480px] min-w-0 flex-[999_1_560px] overflow-hidden rounded-[32px] bg-soft sm:h-[560px]">
          <svg viewBox="0 0 1000 560" preserveAspectRatio="none" aria-hidden className="absolute inset-0 h-full w-full">
            <path
              d="M0 330 C 120 300, 200 360, 320 380 S 480 330, 560 350 S 700 310, 800 330 S 930 300, 1000 290 L 1000 336 C 930 346, 860 376, 800 378 S 690 358, 560 398 S 420 378, 320 426 S 120 346, 0 378 Z"
              fill="#f6f1fd"
            />
            <path d="M600 0 C 620 120, 640 220, 690 330" stroke="#f6f1fd" strokeWidth={12} fill="none" />
          </svg>
          {mapAreas.map((a) => (
            <span key={a.label} className="absolute font-display text-[13px] text-[#8b6fcb] sm:text-[15px]" style={{ left: `${a.x}%`, top: `${a.y}%` }}>
              {a.label}
            </span>
          ))}
          <span className="absolute font-display text-[15px] tracking-[0.06em] text-white" style={{ left: "18%", top: "69%" }}>
            HAN RIVER
          </span>
          {visible.map((p) => {
            const on = sel?.id === p.id;
            const z = on ? 58 : 44;
            return (
              <button
                key={p.id}
                type="button"
                aria-label={p.name}
                aria-pressed={on}
                onClick={() => setSelected(p.id)}
                className={`absolute flex items-center justify-center rounded-full border-[3px] border-white font-display text-white shadow-[0_8px_18px_rgba(42,17,69,0.25)] transition-transform hover:scale-110 ${on ? "z-10 bg-kin text-xl" : "bg-ink text-[15px]"}`}
                style={{ left: `calc(${p.x}% - ${z / 2}px)`, top: `calc(${p.y}% - ${z / 2}px)`, width: z, height: z }}
              >
                {p.id}
              </button>
            );
          })}
          <span className="absolute bottom-4 left-4 rounded-full bg-mist px-3 py-1 text-xs font-bold text-muted">Sample partners · illustrative map</span>
        </div>

        <aside className="flex min-w-0 flex-[1_1_320px] flex-col gap-4">
          {sel ? (
            <div className="flex flex-1 flex-col gap-3 rounded-[28px] bg-white p-6">
              <span className="self-start rounded-full bg-lilac px-3 py-1 text-xs font-extrabold">
                {KIND_LABEL[sel.kind]} · {sel.area}
              </span>
              <h3 className="font-display text-3xl leading-tight">{sel.name}</h3>
              <p className="leading-relaxed text-muted">{sel.description}</p>
              <div className="flex flex-wrap gap-2 text-[13px] font-extrabold">
                <span className="rounded-full bg-mist px-3 py-1.5">{sel.capacity ? `Up to ${sel.capacity} people` : "Service"}</span>
                {sel.privateRoom && <span className="rounded-full bg-mist px-3 py-1.5">✓ Private room</span>}
                {sel.workshop && <span className="rounded-full bg-mist px-3 py-1.5">✓ Workshop-friendly</span>}
              </div>
              {requested[sel.id] ? (
                <p className="mt-auto rounded-2xl bg-[#eaf7ee] px-4 py-3 font-extrabold text-[#1e6b3a]">Request sent — the partner replies within 24h.</p>
              ) : (
                <button
                  type="button"
                  className="btn btn-dark mt-auto self-start"
                  onClick={() => {
                    posthog.capture("partner_availability_requested", {
                      partner_kind: sel.kind,
                      partner_area: sel.area,
                    });
                    posthog.logger.info("partner availability requested", {
                      partner_kind: sel.kind,
                      partner_area: sel.area,
                    });
                    setRequested((requests) => ({ ...requests, [sel.id]: true }));
                  }}
                >
                  Request availability →
                </button>
              )}
            </div>
          ) : (
            <div className="rounded-[28px] bg-white p-6 font-extrabold">No partner matches these filters yet — try a smaller group or another type.</div>
          )}
          <ul className="flex max-h-[260px] flex-col gap-1 overflow-y-auto rounded-[28px] bg-white p-3">
            {visible.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={() => setSelected(p.id)}
                  className={`flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-left ${sel?.id === p.id ? "bg-mist" : "hover:bg-mist"}`}
                >
                  <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-black text-white ${sel?.id === p.id ? "bg-kin" : "bg-ink"}`}>{p.id}</span>
                  <span className="flex flex-col">
                    <span className="font-extrabold">{p.name}</span>
                    <span className="text-[13px] text-muted">
                      {KIND_LABEL[p.kind]} · {p.area}
                      {p.capacity ? ` · ${p.capacity} people` : ""}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
