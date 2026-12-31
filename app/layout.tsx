import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/hanken-grotesk";
import "@fontsource-variable/anek-gujarati";
import "@fontsource-variable/anek-devanagari";
import "./globals.css";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Cost Accountants in Ahmedabad and Vadodara | Dalwadi & Associates",
  description: "Dalwadi & Associates, Cost Accountants, work on cost audit, cost records, GST and costing systems from offices in Ahmedabad and Vadodara.",
  alternates: { canonical: "/" },
  robots: site.live ? undefined : { index: false, follow: false },
  openGraph: { type: "website", locale: "en_IN", siteName: site.name, url: "/" },
};

export const viewport: Viewport = { themeColor: "#1B4F9C" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en-IN"><body>{children}</body></html>;
}
