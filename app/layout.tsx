import type { Metadata, Viewport } from "next";
import { Marcellus, Figtree } from "next/font/google";
import { SvgDefs } from "@/components/icons";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/components/site";
import { getCompanies } from "@/lib/content";
import SiteOnly from "@/components/SiteOnly";
import "./globals.css";

const marcellus = Marcellus({ weight: "400", subsets: ["latin"], variable: "--font-marcellus", display: "swap" });
const figtree = Figtree({ weight: ["400", "500", "600"], subsets: ["latin"], variable: "--font-figtree", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "MBS Group of Companies", template: "%s | MBS Group of Companies" },
  description:
    "Seven companies under one vision. Properties, export, solar, e-commerce, entertainment, network marketing and a foundation, from Port Harcourt, Nigeria.",
  openGraph: {
    title: "MBS Group of Companies",
    description: "One Vision. Many Solutions. Endless Impact.",
    images: ["/images/hero-poster.jpg"],
  },
};

export const viewport: Viewport = { themeColor: "#0a0908" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const companies = (await getCompanies()).map(({ id, name, tag }) => ({ id, name, tag }));
  return (
    <html lang="en" className={`${marcellus.variable} ${figtree.variable}`}>
      <body>
        <SvgDefs />
        <a className="skip" href="#main">Skip to content</a>
        <Header companies={companies} />
        {children}
        <SiteOnly><Footer companies={companies} /></SiteOnly>
      </body>
    </html>
  );
}
