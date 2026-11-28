import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="bg-lilac">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-8 px-5 py-12 sm:px-8">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="KINTHING — Ideas · People · Places" className="h-20 w-auto" />
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold">
          <Link href="/events">Events</Link>
          <Link href="/map">Map</Link>
          <Link href="/create">Create</Link>
          <Link href="/about">About us</Link>
          <Link href="/about#join">Join the pilot</Link>
        </nav>
        <div className="flex flex-col gap-1 text-sm font-bold">
          <a href="https://www.kinthing.com">www.kinthing.com</a>
          <a href="tel:+821021873554">+82 10 2187 3554</a>
          <span>Seoul, South Korea</span>
        </div>
      </div>
      <p className="pb-6 text-center text-xs text-muted">© {new Date().getFullYear()} KINTHING</p>
    </footer>
  );
}
