import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_Bengali } from "next/font/google";

import "@/app/globals.css";
import { cn } from "@/lib/utils";

import type { RootLayoutProps } from "@/types/layout.type";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const notoSansBengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  variable: "--font-bengali",
});

export const metadata: Metadata = {
  title: "OutcomeOS — Marketing Intelligence & Profit Verification",
  description:
    "Static frontend prototype foundation for OutcomeOS: evidence-driven business analytics and profit-aware marketing intelligence.",
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={cn(
        "font-sans",
        geistSans.variable,
        geistMono.variable,
        notoSansBengali.variable,
      )}
    >
      <body>{children}</body>
    </html>
  );
}
