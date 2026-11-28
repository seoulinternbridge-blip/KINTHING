"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/events", label: "Events" },
  { href: "/map", label: "Map" },
  { href: "/create", label: "Create" },
  { href: "/about", label: "About us" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-soft/70 bg-mist/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="KINTHING home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icon.png" alt="" width={40} height={40} className="h-10 w-10" />
          <span className="font-display text-xl">KINTHING</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 text-[15px] font-bold md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={pathname === l.href ? "page" : undefined} className={pathname === l.href ? "text-kin" : "hover:text-kin"}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {/* TODO: Korean version and login are not built yet */}
          <span className="text-[15px] font-bold text-muted" title="Coming soon">한국어</span>
          <span className="text-[15px] font-bold text-muted" title="Coming soon">Log in</span>
          <Link href="/about#join" className="btn btn-dark">Join the pilot</Link>
        </div>

        <button type="button" className="btn btn-light md:hidden" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="flex flex-col gap-1 px-5 pb-4 md:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 font-bold hover:bg-soft">
              {l.label}
            </Link>
          ))}
          <Link href="/about#join" onClick={() => setOpen(false)} className="btn btn-dark mt-2">Join the pilot</Link>
        </nav>
      )}
    </header>
  );
}
