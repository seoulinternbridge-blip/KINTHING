import type { Metadata } from "next";
import Link from "next/link";
import { PartnerMap } from "@/components/PartnerMap";
import { getPartners } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Partner map",
  description: "Cafés, studios, spaces and services in Seoul ready to host your event.",
};

// Re-read partners from Supabase at most once a minute.
export const revalidate = 60;

export default async function MapPage() {
  const partners = await getPartners();

  return (
    <>
      <PartnerMap partners={partners} />
      <section aria-label="Become a partner" className="mx-auto max-w-7xl px-4 pb-22 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-7 rounded-[36px] bg-ink p-8 text-white md:p-12">
          <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-2.5">
            <h2 className="font-display text-4xl leading-[1.05] font-normal md:text-[42px]">
              Run a café, studio <span className="text-lilac">or service?</span>
            </h2>
            <p className="text-[17px] leading-normal text-lilac-soft">Join the map and receive qualified event requests from Kin Creators.</p>
          </div>
          <Link href="/about#join" className="btn-lilac text-[15px]">Become a Kin Partner →</Link>
        </div>
      </section>
    </>
  );
}
