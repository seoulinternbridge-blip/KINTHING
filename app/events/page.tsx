import type { Metadata } from "next";
import EventList from "@/components/EventList";
import FirstEvent from "@/components/FirstEvent";

export const metadata: Metadata = { title: "Events — KINTHING" };

export default function EventsPage() {
  return (
    <>
      <section className="bg-lilac">
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8">
          <h1 className="font-display text-5xl leading-none sm:text-7xl">
            Happening <span className="text-mist">soon</span>
          </h1>
          <p className="mt-4 max-w-[560px] text-lg">Small-group activities, made by locals, in Seoul. Save the ones you like and get notified when tickets open.</p>
        </div>
      </section>
      <section className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8">
        <EventList title={false} />
      </section>
      <div id="notify" className="scroll-mt-20">
        <FirstEvent withForm />
      </div>
    </>
  );
}
