"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/events", label: "Events" },
  { href: "/map", label: "Partner map" },
  { href: "/create", label: "Create" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-lilac">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-5 md:px-8">
        <div className="flex items-center gap-7">
          <Link href="/" aria-label="KINTHING home" className="flex items-center gap-2.5 text-ink no-underline">
            <Image src="/images/logo-mark.png" alt="" width={44} height={44} priority />
            <span className="font-display text-[22px]">KINTHING</span>
          </Link>
          <nav aria-label="Main" className="hidden flex-wrap gap-1.5 lg:flex">
            {links.map((l) => {
              const active = pathname.startsWith(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-3.5 py-2.5 text-[15px] font-bold text-ink no-underline ${active ? "bg-mist" : "hover:bg-mist/60"}`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="hidden items-center gap-2.5 lg:flex">
          <a href="#" className="px-2 py-2.5 text-[15px] font-bold text-ink no-underline">한국어</a>
          <a href="#" className="px-2 py-2.5 text-[15px] font-bold text-ink no-underline">Log in</a>
          <Link href="/about#join" className="btn-dark">Join the pilot</Link>
        </div>

        <button
          type="button"
          className="flex size-11 items-center justify-center rounded-full bg-mist lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>

        {open && (
          <nav id="mobile-nav" aria-label="Mobile" className="flex w-full flex-col gap-1 pb-2 lg:hidden">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={pathname.startsWith(l.href) ? "page" : undefined}
                className="rounded-2xl px-4 py-3 text-base font-bold text-ink no-underline hover:bg-mist"
              >
                {l.label}
              </Link>
            ))}
            <Link href="/about#join" onClick={() => setOpen(false)} className="btn-dark mt-2 self-start">
              Join the pilot
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
