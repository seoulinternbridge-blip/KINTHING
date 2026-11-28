import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Events" },
  { href: "/map", label: "Partner map" },
  { href: "/create", label: "Create an event" },
  { href: "/create#pricing", label: "Plans" },
  { href: "/about", label: "About & contact" },
];

export function SiteFooter() {
  return (
    <footer className="bg-lilac text-ink">
      <div className="mx-auto flex max-w-7xl flex-col gap-9 px-4 pt-14 pb-7 md:px-8">
        <div className="flex flex-wrap items-start justify-between gap-10">
          <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-4">
            <Image src="/images/logo.png" alt="KINTHING — Ideas · People · Places" width={240} height={80} className="h-20 w-auto" />
            <p className="max-w-[340px] text-[15px] leading-relaxed">Ideas, people and places — together in Seoul.</p>
          </div>
          <nav aria-label="Footer" className="grid min-w-0 flex-[1_1_360px] grid-cols-2 gap-x-6 gap-y-2.5 text-[15px] font-bold">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="py-1.5 text-ink no-underline">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-1.5 text-[15px] font-bold">
            <a href="https://www.kinthing.com" className="py-1 text-ink no-underline">www.kinthing.com</a>
            <a href="tel:+821021873554" className="py-1 text-ink no-underline">+82 10 2187 3554</a>
            <span className="py-1">Seoul, South Korea</span>
          </div>
        </div>
        <div className="h-px bg-[#a98fdb]" />
        <div className="flex flex-wrap justify-between gap-3 text-[13px] font-bold">
          <span>© {new Date().getFullYear()} KINTHING</span>
          <span>Free during the pilot</span>
        </div>
      </div>
    </footer>
  );
}
