import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

function Marquee({ text }: { text: string }) {
  return (
    <div aria-hidden="true" className="overflow-hidden py-4.5">
      <p className="marquee-track flex w-max font-display text-[30px] tracking-[0.02em] whitespace-nowrap text-kin">
        <span className="pr-8">{text}</span>
        <span className="pr-8">{text}</span>
      </p>
    </div>
  );
}

/** Dark band presenting the first KINTHING event. `children` adds detail (used on /events). */
export function FirstEvent({ children, compact = false }: { children?: ReactNode; compact?: boolean }) {
  return (
    <section id="first" aria-label="First event" className="overflow-hidden bg-ink text-white">
      <Marquee text="FIRST EVENT. DECEMBER 2026 // K-FASHION: BUILD YOUR BRAND // FIRST EVENT. DECEMBER 2026 // K-FASHION: BUILD YOUR BRAND //" />
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-10 px-4 pt-6 pb-12 md:px-8">
        <div className={`relative w-full min-w-0 flex-[1_1_320px] overflow-hidden rounded-[28px] ${compact ? "h-[380px]" : "h-[460px]"}`}>
          <Image src="/images/creators.jpg" alt="Creators working together on a project" fill sizes="(min-width: 1024px) 500px, 100vw" className="object-cover" />
        </div>
        <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-4">
          <span className="self-start rounded-full bg-orchid px-3 py-1 text-xs font-extrabold tracking-[0.08em] text-ink">
            {compact ? "DEC 2026 · SEOUL" : "WORKSHOP · TALKS"}
          </span>
          <h2 className="font-display text-4xl leading-[1.08] font-normal md:text-[44px]">
            Dream of your own brand?<br />
            <span className="text-lilac">Build it with K-fashion pros.</span>
          </h2>
          <p className="max-w-[560px] text-base leading-relaxed text-lilac-soft">
            {compact
              ? "Our first KINTHING event: professionals from the K-fashion industry share how to create, position and launch a fashion brand — with talks and hands-on time. [DATE] · [VENUE], Seoul."
              : "Professionals from the K-fashion industry share how to create, position and launch a fashion brand — with talks and hands-on time."}
          </p>
          {compact ? <Link href="/events#first" className="btn-lilac self-start">See the event →</Link> : children}
        </div>
      </div>
      {!compact && <Marquee text="IDEAS. PEOPLE. PLACES // FREE DURING THE PILOT // IDEAS. PEOPLE. PLACES // FREE DURING THE PILOT //" />}
    </section>
  );
}
