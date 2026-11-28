import Link from "next/link";
import IdeaBox from "@/components/IdeaBox";
import Roles from "@/components/Roles";
import EventList from "@/components/EventList";
import FirstEvent from "@/components/FirstEvent";
import JoinForm from "@/components/JoinForm";
import { PinIcon, SparkIcon } from "@/components/Icons";

const highlights = [
  { href: "/events", title: "First event", text: "K-Fashion: build your own brand, with industry pros.", tag: "DEC 2026", img: "/photo-workshop.jpg" },
  { href: "/map", title: "Partner map", text: "Cafés, studios, spaces and services across Seoul.", icon: "pin" },
  { href: "/create", title: "Kin AI", text: "Your assistant from first idea to live event.", icon: "spark" },
] as const;

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-lilac pb-28">
        <div className="mx-auto max-w-[1280px] px-5 pt-6 sm:px-8">
          <div className="relative h-[420px] sm:h-[560px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photo-group.jpg"
              alt="A small group planning an event around a table"
              className="absolute left-[8%] top-2 h-[340px] w-[84%] object-cover sm:left-[18%] sm:h-[470px] sm:w-[64%]"
              style={{ borderRadius: "48% 48% 36% 36% / 46% 46% 30% 30%" }}
            />
            <h1 className="absolute inset-x-0 top-[90px] text-center font-display text-[84px] leading-[0.9] tracking-tight text-mist [text-shadow:0_6px_30px_rgba(42,17,69,0.25)] sm:top-[140px] sm:text-[168px]">
              got an
              <br />
              idea?
            </h1>
            <p className="absolute inset-x-0 top-[290px] text-center text-xl font-extrabold text-mist sm:top-[452px] sm:text-3xl">let’s make it real</p>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <p className="text-[15px] font-bold leading-snug">
              Ideas, people and places
              <br />— together in Seoul
            </p>
            <Link href="/create" className="btn btn-dark">
              Share your idea →
            </Link>
            <a href="#video" className="btn btn-light">
              ▶ Watch the demo · 1 min
            </a>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {highlights.map((h) => (
              <Link key={h.title} href={h.href} className="lift flex h-[150px] items-stretch gap-3.5 rounded-3xl bg-mist p-2.5">
                {"img" in h ? (
                  <span className="relative w-[132px] shrink-0 overflow-hidden rounded-[18px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={h.img} alt="" className="absolute inset-0 h-full w-full object-cover" />
                  </span>
                ) : (
                  <span className={`flex w-[132px] shrink-0 items-center justify-center rounded-[18px] ${h.icon === "pin" ? "bg-soft" : "bg-kin"}`}>
                    {h.icon === "pin" ? <PinIcon size={58} stroke="#6a2bc2" /> : <SparkIcon size={54} stroke="#fff" />}
                  </span>
                )}
                <span className="flex min-w-0 flex-1 flex-col justify-center gap-1 py-1.5 pr-1.5">
                  {"tag" in h && <span className="self-start rounded-full bg-ink px-2 py-0.5 text-[11px] font-extrabold text-white">{h.tag}</span>}
                  <span className="font-display text-xl leading-tight">{h.title}</span>
                  <span className="text-[13px] leading-snug text-muted">{h.text}</span>
                  <span className="text-[13px] font-extrabold text-kin">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Idea box overlapping the hero */}
      <section className="relative z-10 mx-auto -mt-14 max-w-[1280px] px-5 sm:px-8">
        <IdeaBox />
      </section>

      {/* Demo video */}
      <section id="video" className="mx-auto max-w-[1280px] scroll-mt-24 px-5 pt-20 sm:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-4xl leading-none sm:text-5xl">
            See how it works <span className="text-kin">in 1 minute</span>
          </h2>
          <p className="max-w-[420px] text-[15px] text-muted">From a simple idea to a live event: brief, venue, tickets, promotion and Kin AI — step by step.</p>
        </div>
        <div className="rounded-[32px] bg-ink p-3.5 shadow-[0_24px_60px_rgba(42,17,69,0.18)]">
          <video controls preload="none" playsInline poster="/demo-poster.jpg" src="/demo.mp4" aria-label="KINTHING demo video: how to create your event" className="block aspect-video w-full rounded-[22px] bg-ink" />
        </div>
      </section>

      {/* Meet the Kin */}
      <section className="mx-auto max-w-[1280px] px-5 pb-20 pt-20 sm:px-8">
        <div className="mb-8 flex flex-wrap items-start gap-10">
          <h2 className="min-w-0 flex-[1_1_460px] font-display text-4xl leading-tight sm:text-5xl">
            Turning ideas into <span className="text-kin">real moments</span> with real people
          </h2>
          <p className="min-w-0 flex-[1_1_380px] text-[17px] leading-relaxed text-muted">
            KINTHING is more than an event platform. We guide you from a first idea to a real experience in Seoul — matching you with the right people, venues and local services, so organizing feels easy, even the first time.
          </p>
        </div>
        <Roles />
      </section>

      {/* Happening soon */}
      <section className="mx-auto max-w-[1280px] px-5 pb-20 sm:px-8">
        <EventList />
      </section>

      <FirstEvent />

      {/* Pilot CTA */}
      <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8">
        <div className="flex flex-wrap items-center gap-10 rounded-[36px] bg-white p-7 sm:p-11">
          <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-3">
            <h2 className="font-display text-4xl leading-tight sm:text-[46px]">
              Be part of the <span className="text-kin">first Kin.</span>
            </h2>
            <p className="leading-relaxed text-muted">Join the December pilot in Seoul. Tell us who you are and we’ll reach out personally — free during the pilot.</p>
          </div>
          <div className="min-w-0 flex-[1_1_440px]">
            <JoinForm />
          </div>
        </div>
      </section>
    </>
  );
}
