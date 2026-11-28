"use client";

import { useState } from "react";
import posthog from "posthog-js";
import { SparkIcon } from "./Icons";

// Demo answers. In production, connect this to an AI API with the creator's brief as context.
const QA: [string, string][] = [
  [
    "Help me build the program",
    "Here is a 3-hour flow: 1) a panel where K-fashion founders share how they launched, 2) a hands-on session to define your brand name and story, 3) a feedback round where the pros review each idea.",
  ],
  ["What price should I set?", "Start from your break-even (venue + materials ÷ seats), then add what your time is worth. An early-bird price helps fill the first seats."],
  ["How do I invite the speakers?", "Send each pro a short brief: the audience, the topic, the format (e.g. a 15-min talk + Q&A) and the date. Add them as speakers so they appear on your page and flyer."],
  ["Write my Instagram caption", "Dreaming of your own fashion brand? Meet K-fashion pros and shape your brand in one afternoon — December in Seoul. Limited seats, link in bio."],
];

type Msg = { me: boolean; text: string };

export default function KinAI() {
  const [msgs, setMsgs] = useState<Msg[]>([{ me: false, text: "Hi! I’m Kin. I can help with your program, price, speakers and promotion. Pick a question or type your own." }]);
  const [draft, setDraft] = useState("");

  const ask = (q: string, promptSource: "preset" | "custom") => {
    const found = QA.find(([k]) => k === q);
    const answer = found ? found[1] : "Good question! In the full version I answer anything about your event, using your brief, your venue and your tickets.";
    posthog.capture("ai_assistance_requested", { prompt_source: promptSource });
    posthog.logger.info("ai assistance requested", { prompt_source: promptSource });
    setMsgs((m) => [...m, { me: true, text: q }, { me: false, text: answer }]);
  };

  return (
    <div className="flex h-[520px] flex-col overflow-hidden rounded-3xl bg-white shadow-[0_20px_50px_rgba(42,17,69,0.18)]">
      <div className="flex items-center gap-3 bg-ink px-5 py-4 text-white">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-kin">
          <SparkIcon size={20} stroke="#fff" />
        </span>
        <div>
          <p className="font-extrabold">Kin Assistant</p>
          <p className="text-xs text-lilac">AI help for your event</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2.5 overflow-y-auto bg-[#fbf9ff] p-4" aria-live="polite">
        {msgs.map((m, i) => (
          <p
            key={i}
            className={`max-w-[85%] whitespace-pre-line rounded-[18px] px-4 py-2.5 text-sm leading-relaxed ${m.me ? "self-end bg-kin text-white" : "self-start border border-soft bg-white"}`}
          >
            {m.text}
          </p>
        ))}
      </div>
      <div className="flex flex-wrap gap-1.5 px-3 pt-2.5">
        {QA.map(([q]) => (
          <button key={q} type="button" onClick={() => ask(q, "preset")} className="rounded-full bg-mist px-3 py-2 text-[13px] font-extrabold text-kin hover:bg-soft">
            {q}
          </button>
        ))}
      </div>
      <form
        className="flex gap-2 p-3"
        onSubmit={(e) => {
          e.preventDefault();
          if (draft.trim()) {
            ask(draft.trim(), "custom");
            setDraft("");
          }
        }}
      >
        <label htmlFor="kin-ai-input" className="sr-only">
          Ask Kin AI
        </label>
        <input
          id="kin-ai-input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Ask anything about your event…"
          className="min-w-0 flex-1 rounded-full border-2 border-soft px-4 py-2.5 text-[15px] outline-none focus:border-kin"
        />
        <button type="submit" className="btn btn-dark !px-4" aria-label="Send">
          →
        </button>
      </form>
    </div>
  );
}
