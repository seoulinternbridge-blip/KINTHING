"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const DEFAULT_IDEA = "A K-fashion workshop on how to create your own brand, with industry pros, for about 20 people.";
const EXAMPLES = ["A book club in English & Korean", "A ceramics class for 8 in Hongdae", "A rooftop meetup for 30 in Itaewon"];

type Kind = "workshop" | "talk" | "club" | "social" | "food" | "default";

const FORMAT: Record<Kind, string> = {
  workshop: "Hands-on workshop",
  talk: "Talk + Q&A",
  club: "Book club",
  social: "Meetup / social",
  food: "Social dining",
  default: "Small-group activity",
};

const VENUE: Record<Kind, string> = {
  workshop: "Studio or café room",
  talk: "Seminar room",
  club: "Café private room",
  social: "Rooftop or loft",
  food: "Restaurant or café",
  default: "Café or studio",
};

const AREAS: [string, string, string][] = [
  ["seongsu", "성수", "Seongsu"],
  ["hongdae", "홍대", "Hongdae"],
  ["gangnam", "강남", "Gangnam"],
  ["itaewon", "이태원", "Itaewon"],
  ["jongno", "종로", "Jongno"],
  ["mapo", "마포", "Mapo"],
];

/** A quick keyword-based preview. In production, Kin AI writes the brief. */
export function buildBrief(idea: string) {
  const low = idea.toLowerCase();
  const has = (words: string[]) => words.some((w) => low.includes(w));
  const kind: Kind = has(["workshop", "class", "atelier", "워크숍", "클래스", "공방", "도예"])
    ? "workshop"
    : has(["talk", "panel", "conference", "lecture", "토크", "강연", "세미나"])
      ? "talk"
      : has(["book", "club", "북클럽", "독서"])
        ? "club"
        : has(["dinner", "brunch", "food", "cooking", "브런치", "다이닝", "요리"])
          ? "food"
          : has(["meetup", "party", "social", "rooftop", "밋업", "파티", "모임", "루프탑"])
            ? "social"
            : "default";
  const num = idea.match(/(\d+)/)?.[1];
  const area = AREAS.find(([en, ko]) => low.includes(en) || idea.includes(ko));
  return [
    { k: "Format", v: FORMAT[kind] },
    { k: "Group", v: num ? `${num} people` : "Small group (8–15)" },
    { k: "Venue", v: VENUE[kind] },
    { k: "Area", v: area ? area[2] : "Anywhere in Seoul" },
  ];
}

export default function IdeaBox() {
  const [idea, setIdea] = useState(DEFAULT_IDEA);
  const brief = useMemo(() => buildBrief(idea), [idea]);

  return (
    <div className="flex flex-wrap gap-7 rounded-[32px] bg-white p-6 shadow-[0_24px_60px_rgba(42,17,69,0.14)] sm:p-8">
      <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-3">
        <span className="text-[13px] font-extrabold tracking-[0.12em] text-kin">TRY IT NOW</span>
        <h2 className="font-display text-3xl leading-tight sm:text-4xl">
          Type your idea.
          <br />
          Get your event brief.
        </h2>
        <label htmlFor="idea" className="mt-1 text-sm font-extrabold">
          Your idea, in a few words
        </label>
        <textarea
          id="idea"
          rows={3}
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          className="resize-y rounded-[20px] border-2 border-lilac bg-mist px-4 py-3 text-lg leading-relaxed outline-none focus:border-kin"
        />
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[13px] font-extrabold text-muted">Try:</span>
          {EXAMPLES.map((ex) => (
            <button key={ex} type="button" className="chip !min-h-9 text-[13px]" onClick={() => setIdea(ex)}>
              {ex}
            </button>
          ))}
        </div>
      </div>

      <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-4 rounded-3xl bg-mist p-6" aria-live="polite">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icon.png" alt="" className="h-8 w-8" />
          <span className="font-display text-2xl">Your brief</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {brief.map((b) => (
            <div key={b.k} className="rounded-2xl bg-white px-4 py-3">
              <p className="text-xs font-extrabold text-kin">{b.k}</p>
              <p className="mt-0.5 font-extrabold">{b.v}</p>
            </div>
          ))}
        </div>
        <Link href="/create" className="btn btn-dark self-start">
          Continue with this idea →
        </Link>
        <p className="text-[13px] text-muted">A first preview — Kin AI refines it with you.</p>
      </div>
    </div>
  );
}
