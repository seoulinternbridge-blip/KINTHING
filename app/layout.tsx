import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Nunito, Paytone_One } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const paytone = Paytone_One({ subsets: ["latin"], weight: "400", variable: "--font-paytone", display: "swap" });
const nunito = Nunito({ subsets: ["latin"], weight: ["400", "600", "700", "800"], variable: "--font-nunito", display: "swap" });

export const metadata: Metadata = {
  title: "KINTHING — Ideas · People · Places",
  description: "KINTHING guides you from a first idea to a real event in Seoul — with the right people, venues and local services, all in one place.",
  icons: { icon: "/icon.png" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${paytone.variable} ${nunito.variable}`}>
      <body className="min-h-screen antialiased">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
