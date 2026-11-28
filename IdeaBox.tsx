"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

const DEFAULT_IDEA =
  "A K-fashion workshop on how to create your own brand, with industry pros, for about 20 people.";
const CHIPS = [
  "A book club in English & Korean",
  "A ceramics class for 8 in Hongdae",
  "A rooftop meetup for 30 in Itaewon",
];
const FORMAT = { workshop: "Hands-on workshop", talk: "Talk + Q&A", club: "Book club", social: "Meetup / social", food: "Social dining", def: "Small-group activity" };
const VENUE = { workshop: "Studio or café room", talk: "Seminar room", club: "Café private room", social: "Rooftop or loft", food: "Restaurant or café", def: "Café or studio" };
const AREAS = ["Seongsu", "Hongdae", "Gangnam", "Itaewon", "Jongno", "Mapo"];

type Kind = keyof typeof FORMAT;

function makeBrief(idea: string) {
  const low = idea.toLowerCase();
  const has = (ws: string[]) => ws.some((w) => low.includes(w));
  const kind: Kind = has(["workshop", "class", "atelier"]) ? "workshop"
    : has(["talk", "panel", "conference", "lecture"]) ? "talk"
    : has(["book", "club"]) ? "club"
    : has(["dinner", "brunch", "food", "cooking"]) ? "food"
    : has(["meetup", "party", "social", "rooftop"]) ? "social"
    : "def";
  const num = idea.match(/(\d+)/)?.[1];
  const area = AREAS.find((a) => low.includes(a.toLowerCase()));
  return [
    { k: "Format", v: FORMAT[kind] },
    { k: "Group", v: num ? `${num} people` : "Small group (8–15)" },
    { k: "Venue", v: VENUE[kind] },
    { k: "Area", v: area ?? "Anywhere in Seoul" },
  ];
}

export function IdeaBox() {
  const [idea, setIdea] = useState(DEFAULT_IDEA);
  const brief = useMemo(() => makeBrief(idea), [idea]);

  return (
    <div className="flex flex-wrap gap-7 rounded-[32px] bg-white p-6 shadow-[0_24px_60px_rgba(42,17,69,0.14)] md:p-8">
      <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-3">
        <span className="eyebrow text-kin">TRY IT NOW</span>
        <h2 className="font-display text-3xl leading-[1.08] font-normal md:text-4xl">
          Type your idea.<br />Get your event brief.
        </h2>
        <label htmlFor="ideaBox" className="mt-1 text-sm font-extrabold">Your idea, in a few words</label>
        <textarea
          id="ideaBox"
          rows={3}
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          className="resize-y rounded-[20px] border-2 border-lilac bg-mist px-4.5 py-4 text-lg leading-normal"
        />
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[13px] font-extrabold text-subtle">Try:</span>
          {CHIPS.map((c) => (
            <button key={c} type="button" onClick={() => setIdea(c)} className="chip bg-lilac-soft text-[13px] text-ink hover:bg-lilac">
              {c}
            </button>
          ))}
        </div>
      </div>
      <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-3.5 rounded-3xl bg-mist p-6">
        <div className="flex items-center gap-2.5">
          <Image src="/images/logo-mark.png" alt="" width={32} height={32} />
          <span className="font-display text-[22px]">Your brief</span>
        </div>
        <dl className="grid grid-cols-2 gap-2.5" aria-live="polite">
          {brief.map((b) => (
            <div key={b.k} className="rounded-2xl bg-white px-3.5 py-3">
              <dt className="text-xs font-extrabold text-kin">{b.k}</dt>
              <dd className="mt-0.5 text-[15px] font-extrabold">{b.v}</dd>
            </div>
          ))}
        </dl>
        <Link href="/create" className="btn-dark self-start">Continue with this idea →</Link>
        <p className="text-[13px] text-subtle">A first preview — Kin AI refines it with you.</p>
      </div>
    </div>
  );
}
