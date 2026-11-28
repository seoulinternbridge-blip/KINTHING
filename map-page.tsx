import type { Metadata } from "next";
import Link from "next/link";
import PartnerMap from "@/components/PartnerMap";

export const metadata: Metadata = { title: "Partner map — KINTHING" };

export default function MapPage() {
  return (
    <>
      <section className="mx-auto max-w-[1280px] px-5 pb-6 pt-14 sm:px-8">
        <h1 className="font-display text-5xl leading-none sm:text-6xl">
          Find your place <span className="text-kin">in Seoul</span>
        </h1>
        <p className="mt-3 max-w-[620px] text-lg text-muted">Cafés, studios, spaces and services ready to host your idea. Filter by group size, private room or workshop-friendly.</p>
      </section>
      <section className="mx-auto max-w-[1280px] px-5 pb-16 sm:px-8">
        <PartnerMap />
      </section>
      <section className="mx-auto max-w-[1280px] px-5 pb-20 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-[32px] bg-ink p-8 text-white sm:p-10">
          <div className="max-w-[640px]">
            <h2 className="font-display text-3xl sm:text-4xl">You run a café, studio or space?</h2>
            <p className="mt-2 text-soft">Become a Kin Partner: receive qualified event requests and fill your off-peak hours.</p>
          </div>
          <Link href="/about#join" className="btn bg-lilac text-ink hover:bg-white">
            Become a partner →
          </Link>
        </div>
      </section>
    </>
  );
}
