import { Bike, Clock, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { photos } from "@/lib/gallery";
import { directionsUrl, mapEmbedUrl, navLinks, site } from "@/lib/site";
import { OpenStatus } from "./open-status";
import { Photo } from "./photo";
import { Headline, Logo, PillLink } from "./ui";

function Detail({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="border-t border-ink/12 py-5 pl-9">
      <dt className="relative text-sm font-semibold text-ink/85">
        <span className="absolute -left-9 top-0 text-leaf" aria-hidden="true">
          {icon}
        </span>
        {label}
      </dt>
      <dd className="mt-1 text-[17px] leading-relaxed">{children}</dd>
    </div>
  );
}

const icon = { size: 21, strokeWidth: 1.6 };

export function Visit() {
  const { address, hours, phone, delivery } = site;
  return (
    <section id="visit" aria-labelledby="visit-title" className="bg-foam py-20 md:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div>
          <Headline id="visit-title" lines={["Come say hi"]} />
          <OpenStatus className="mt-6" />
          <dl className="mt-8">
            <Detail icon={<MapPin {...icon} />} label="Address">
              {address.street}, {address.city}, {address.province}
              <br />
              {address.landmark}
            </Detail>
            <Detail icon={<Clock {...icon} />} label="Hours">
              Open daily, {hours.label}
            </Detail>
            <Detail icon={<Phone {...icon} />} label="Call or text">
              <a href={phone.href} className="inline-flex min-h-11 min-w-11 whitespace-nowrap items-center underline decoration-matcha decoration-2 underline-offset-4 hover:decoration-leaf">
                {phone.label}
              </a>
            </Detail>
            <Detail icon={<Bike {...icon} />} label="Delivery">
              {delivery.hours}. {delivery.fee}.
              <br />
              <a
                href={site.orderOnline}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 min-w-11 whitespace-nowrap items-center underline decoration-matcha decoration-2 underline-offset-4 hover:decoration-leaf"
              >
                Order online
              </a>
            </Detail>
          </dl>
          <div className="mt-4 flex flex-wrap gap-3">
            <PillLink href={directionsUrl}>
              <Navigation size={17} aria-hidden="true" /> Get directions
            </PillLink>
            <PillLink href={phone.href} variant="line">
              <Phone size={17} aria-hidden="true" /> Call
            </PillLink>
            <PillLink href={site.messenger} variant="line">
              <MessageCircle size={17} aria-hidden="true" /> Message us
            </PillLink>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:items-stretch">
          <figure data-reveal="">
            <Photo
              src={photos.storefrontDay.src}
              alt={photos.storefrontDay.alt}
              sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 90vw"
              className="arch aspect-[3/4] sm:aspect-auto sm:h-[520px] lg:h-[620px]"
            />
            <figcaption className="mt-3 px-1 text-[15px]">Look for this sign on the highway.</figcaption>
          </figure>
          <div className="h-[380px] overflow-hidden rounded-[28px] bg-sage sm:h-[520px] lg:h-[620px]">
            <iframe
              src={mapEmbedUrl}
              title={`Map to ${site.name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="size-full border-0"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const link = "inline-flex min-h-11 min-w-11 whitespace-nowrap items-center hover:underline underline-offset-4 decoration-2";
  return (
    <footer className="bg-sage pb-24 pt-16 lg:pb-12">
      <div className="wrap">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Logo size={112} />
            <p className="headline mt-7 max-w-[13em] text-[clamp(2rem,1.4rem+2.6vw,3.5rem)]">
              Your seat by the leaves is waiting.
            </p>
          </div>
          <div className="grid gap-x-14 gap-y-6 sm:grid-cols-[auto_auto] lg:pb-1">
            <ul className="grid grid-cols-2 gap-x-10 text-[15px] font-medium">
              {navLinks.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} className={link}>
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <a href={site.facebook} target="_blank" rel="noopener noreferrer" className={link}>
                  Facebook
                </a>
              </li>
              <li>
                <a href={site.orderOnline} target="_blank" rel="noopener noreferrer" className={link}>
                  Order online
                </a>
              </li>
            </ul>
            <div className="text-[15px] leading-relaxed">
              <p className="pt-2.5">
                Open daily
                <br />
                {site.hours.label}
              </p>
              <a href={site.phone.href} className={`${link} font-semibold`}>
                {site.phone.label}
              </a>
            </div>
          </div>
        </div>
        <p className="mt-12 border-t border-ink/15 pt-6 text-sm">
          {site.name}, {site.address.street}, {site.address.city}, {site.address.province}
        </p>
      </div>
    </footer>
  );
}
