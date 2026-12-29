import { Favorites } from "@/components/favorites";
import { Hero, Strip } from "@/components/hero";
import { FullMenu } from "@/components/menu";
import { MoodPicker } from "@/components/mood";
import { MotionProvider, Reveals, ScrollProgress } from "@/components/motion";
import { Nav } from "@/components/nav";
import { Place } from "@/components/place";
import { Snaps } from "@/components/snaps";
import { Footer, Visit } from "@/components/visit";
import { site } from "@/lib/site";

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const base = host ? `https://${host}` : "";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: site.name,
  description: site.description,
  ...(base && {
    url: base,
    hasMenu: `${base}/#menu`,
    logo: `${base}/brand/logo.jpg`,
    image: [`${base}/gallery/storefront-day.jpg`, `${base}/gallery/interior-full.jpg`],
  }),
  telephone: site.phone.href.replace("tel:", ""),
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.province,
    addressCountry: site.address.country,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: `${site.hours.open}:00`,
    closes: site.hours.close === 24 ? "00:00" : `${site.hours.close}:00`,
  },
  sameAs: [site.facebook],
};

export default function Home() {
  return (
    <MotionProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <a
        href="#menu"
        className="fixed left-4 top-3 z-[60] -translate-y-24 rounded-full bg-leaf px-5 py-3 font-semibold text-white focus:translate-y-0"
      >
        Skip to the menu
      </a>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <Strip />
        <Favorites />
        <MoodPicker />
        <FullMenu />
        <Place />
        <Snaps />
        <Visit />
      </main>
      <Footer />
      <Reveals />
    </MotionProvider>
  );
}
