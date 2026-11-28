import type { Metadata } from "next";
import Roles from "@/components/Roles";
import JoinForm from "@/components/JoinForm";

export const metadata: Metadata = { title: "About us — KINTHING" };

const values = [
  { title: "Local", text: "Real places in Seoul's neighborhoods, from Seongsu to Hongdae." },
  { title: "Human", text: "Small groups where people actually meet — locals and internationals together." },
  { title: "Easy", text: "Everything in one place, so anyone can host, even the first time." },
  { title: "Fair", text: "Free to start, and creators earn from the events they make." },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-lilac">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-10 px-5 py-16 sm:px-8">
          <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-5">
            <h1 className="font-display text-5xl leading-none sm:text-7xl">
              Ideas. People.
              <br />
              <span className="text-mist">Places.</span>
            </h1>
            <p className="max-w-[560px] text-lg leading-relaxed">
              Many people in Seoul have ideas for workshops, meetups or talks — but organizing a first event means juggling venues, services, payments and messages across ten apps. KINTHING brings it all together, so ideas become real moments.
            </p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/photo-group.jpg"
            alt="People planning an event together"
            className="h-[360px] w-full min-w-0 flex-[1_1_380px] object-cover"
            style={{ borderRadius: "46% 54% 40% 60% / 52% 42% 58% 48%" }}
          />
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8">
        <h2 className="mb-8 font-display text-4xl sm:text-5xl">
          Meet the <span className="text-kin">Kin</span>
        </h2>
        <Roles />
      </section>

      <section className="mx-auto max-w-[1280px] px-5 pb-20 sm:px-8">
        <h2 className="mb-8 font-display text-4xl sm:text-5xl">What we care about</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.title} className="rounded-3xl bg-white p-6">
              <p className="font-display text-2xl text-kin">{v.title}</p>
              <p className="mt-2 leading-relaxed text-muted">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="join" className="scroll-mt-24 bg-ink text-white">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-10 px-5 py-20 sm:px-8">
          <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-3">
            <h2 className="font-display text-4xl leading-tight sm:text-5xl">
              Join the <span className="text-lilac">pilot</span>
            </h2>
            <p className="leading-relaxed text-soft">December 2026 in Seoul. Choose one or more roles and we’ll reach out personally.</p>
            <p className="text-sm text-soft">Founded by Nadia Dekkar &amp; Anissa Brun · +82 10 2187 3554</p>
          </div>
          <div className="min-w-0 flex-[1_1_480px] rounded-[28px] bg-mist p-6 text-ink">
            <JoinForm />
          </div>
        </div>
      </section>
    </>
  );
}
