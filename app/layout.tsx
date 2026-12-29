import type { Metadata, Viewport } from "next";
import { Anton, Caveat, DM_Sans } from "next/font/google";
import { Loader, LoaderScript } from "@/components/loader";
import { site } from "@/lib/site";
import "./globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const caveat = Caveat({ subsets: ["latin"], weight: "500", variable: "--font-caveat", preload: false });

// Vercel fills this in by itself, so share images get a full address.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: "en_PH",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#dde8c8" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${anton.variable} ${dmSans.variable} ${caveat.variable} antialiased`}
    >
      <body>
        <LoaderScript />
        <Loader />
        {children}
      </body>
    </html>
  );
}
