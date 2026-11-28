import type { Metadata } from "next";
import IdeaBox from "@/components/IdeaBox";
import KinAI from "@/components/KinAI";
import EarningsCalculator from "@/components/EarningsCalculator";
import { plans, steps } from "@/lib/data";

export const metadata: Metadata = { title: "Create an event — KINTHING" };

const PLAN_TONE = {
  light: "bg-white",
  kin: "bg-kin text-white",
  lilac: "bg-lilac",
} as const;

export default function CreatePage() {
  return (
    <>
      <section className="bg-lilac pb-24">
        <div className="mx-auto max-w-[1280px] px-5 pt-14 sm:px-8">
          <h1 className="font-display text-5xl leading-none sm:text-7xl">
            From idea to event,
            <br />
            <span className="text-mist">step by step</span>
          </h1>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-14 max-w-[1280px] px-5 sm:px-8">
        <IdeaBox />
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8">
        <h2 className="mb-8 font-display text-4xl sm:text-5xl">
          Five steps, <span className="text-kin">no stress</span>
        </h2>
        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s, i) => (
            <li key={s.title} className="lift flex flex-col gap-2 rounded-3xl bg-white p-5">
              <span className="font-display text-4xl leading-none text-kin">{i + 1}</span>
              <span className="text-[17px] font-extrabold">{s.title}</span>
              <span className="text-sm leading-relaxed text-muted">{s.text}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-10 px-5 pb-20 sm:px-8">
        <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-4">
          <h2 className="font-display text-4xl leading-tight sm:text-5xl">
            Stuck? <span className="text-kin">Ask Kin AI.</span>
          </h2>
          <p className="text-lg leading-relaxed text-muted">Your assistant at every step: program, price, speakers, venue questions and ready-to-post captions in English and Korean.</p>
        </div>
        <div className="min-w-0 flex-[1_1_440px]">
          <KinAI />
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 pb-20 sm:px-8">
        <EarningsCalculator />
      </section>

      <section id="plans" className="mx-auto max-w-[1280px] px-5 pb-24 sm:px-8">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-4xl sm:text-5xl">Simple plans</h2>
          <p className="text-muted">Plans launch in Q2 2027 — everything is free during the pilot.</p>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {plans.map((p) => (
            <div key={p.name} className={`flex flex-col gap-2.5 rounded-[26px] p-7 ${PLAN_TONE[p.tone]}`}>
              <span className="font-extrabold">{p.name}</span>
              <span className="font-display text-[44px] leading-none">
                {p.price}
                <span className="font-sans text-[15px]">{p.per}</span>
              </span>
              <span className={`leading-relaxed ${p.tone === "kin" ? "text-soft" : "text-muted"}`}>{p.text}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
