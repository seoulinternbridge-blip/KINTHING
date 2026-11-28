import type { Metadata } from "next";
import { Nunito, Paytone_One } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const paytone = Paytone_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-paytone",
  display: "swap",
});

const nunito = Nunito({
  weight: ["400", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "KINTHING — Ideas · People · Places",
    template: "%s · KINTHING",
  },
  description:
    "Turn your idea into a real event in Seoul — with the right people, venues and local services.",
  icons: { icon: "/images/logo-mark.png" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${paytone.variable} ${nunito.variable}`}>
      <body className="overflow-x-hidden">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
