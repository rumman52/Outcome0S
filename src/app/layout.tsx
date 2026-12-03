import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_Bengali, Roboto } from "next/font/google";

import "@/app/globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

import type { RootLayoutProps } from "@/types/layout.type";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const notoSansBengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  variable: "--font-bengali",
  display: "swap",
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
        roboto.variable,
        geistMono.variable,
        notoSansBengali.variable,
      )}
    >
      <body>
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  );
}
