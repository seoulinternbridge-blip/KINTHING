import { firstEvent } from "@/lib/data";
import JoinForm from "./JoinForm";

function Marquee({ text }: { text: string }) {
  const line = `${text} // `.repeat(4);
  return (
    <div className="overflow-hidden py-4" aria-hidden>
      <div className="marquee font-display text-[30px] whitespace-nowrap text-kin">
        <span className="pr-4">{line}</span>
        <span className="pr-4">{line}</span>
      </div>
    </div>
  );
}

export default function FirstEvent({ withForm = false }: { withForm?: boolean }) {
  return (
    <section id="first" className="overflow-hidden bg-ink text-white">
      <Marquee text="FIRST EVENT. DECEMBER 2026 // K-FASHION: BUILD YOUR BRAND" />
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-stretch gap-10 px-5 pb-10 pt-6 sm:px-8">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/photo-workshop.jpg" alt="Creators working together on a project" className="h-[420px] w-full min-w-0 flex-[1_1_320px] rounded-[28px] object-cover" />
        <div className="flex min-w-0 flex-[999_1_520px] flex-col justify-center gap-4">
          <h2 className="font-display text-4xl leading-tight sm:text-[44px]">
            Dream of your own brand?
            <br />
            <span className="text-lilac">Build it with K-fashion pros.</span>
          </h2>
          <p className="max-w-[560px] leading-relaxed text-soft">{firstEvent.description}</p>
          <p className="text-sm font-bold">
            {firstEvent.date} · {firstEvent.venue} · Speakers: {firstEvent.speakers}
          </p>
          <div className="mt-2 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            {firstEvent.program.map((p, i) => (
              <div key={p.n} className={`flex flex-col gap-1.5 rounded-[22px] p-4 ${i === 0 ? "bg-mist text-ink" : i === 1 ? "bg-lilac text-ink" : "bg-kin text-white"}`}>
                <span className={`font-display text-[26px] ${i === 0 ? "text-kin" : i === 2 ? "text-soft" : ""}`}>{p.n}</span>
                <span className="font-extrabold">{p.title}</span>
                <span className={`text-sm ${i === 2 ? "text-soft" : "text-muted"}`}>{p.text}</span>
              </div>
            ))}
          </div>
          {withForm ? (
            <div className="mt-3 max-w-[520px]">
              <JoinForm variant="notify" dark />
            </div>
          ) : (
            <a href="/events#notify" className="btn mt-2 self-start bg-lilac text-ink hover:bg-white">
              Get notified →
            </a>
          )}
        </div>
      </div>
      <Marquee text="IDEAS. PEOPLE. PLACES // FREE DURING THE PILOT" />
    </section>
  );
}
