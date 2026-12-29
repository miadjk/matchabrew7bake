"use client";

import { ArrowUpRight, MapPin, Menu, MessageCircle, UtensilsCrossed, X } from "lucide-react";
import { useEffect, useState } from "react";
import { directionsUrl, navLinks, site } from "@/lib/site";
import { Modal } from "./modal";
import { OpenStatus } from "./open-status";
import { Logo, PillLink } from "./ui";

/** Which section is on screen, and how far the page has moved. */
function useScrollSpy() {
  const [state, setState] = useState({ active: "home", scrolled: false, pastHero: false });
  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      let active = "home";
      for (const { id } of navLinks) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= innerHeight * 0.4) active = id;
      }
      const hero = document.getElementById("home");
      const next = {
        active,
        scrolled: scrollY > 24,
        pastHero: hero ? hero.getBoundingClientRect().bottom <= 60 : false,
      };
      setState((prev) =>
        prev.active === next.active && prev.scrolled === next.scrolled && prev.pastHero === next.pastHero
          ? prev
          : next,
      );
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(read);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);
  return state;
}

export function Nav() {
  const { active, scrolled, pastHero } = useScrollSpy();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow] duration-300 ${
          scrolled ? "bg-cream shadow-[0_1px_0_rgb(47_78_63/0.1)]" : ""
        }`}
      >
        <nav
          aria-label="Main"
          className={`wrap flex items-center justify-between transition-[height] duration-300 ease-soft ${
            scrolled ? "h-[60px]" : "h-[84px]"
          }`}
        >
          <a href="#home" className="flex min-h-11 items-center gap-3 font-semibold leading-tight">
            <Logo
              size={56}
              className={`origin-left transition-[width,height] duration-300 ease-soft ${scrolled ? "size-11" : "size-14"}`}
            />
            <span className="text-[15px]">
              Matcha
              <br />
              Brew &amp; Bake
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "true" : undefined}
                  className={`flex min-h-11 items-center rounded-full px-4 text-[15px] font-medium transition-colors duration-200 ${
                    active === id ? "bg-matcha/55" : "hover:bg-matcha/25"
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <PillLink href={site.orderOnline} className="min-h-11! px-5! max-sm:hidden">
              Order online
            </PillLink>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-haspopup="dialog"
              className="grid size-12 place-items-center rounded-full bg-cream lg:hidden"
            >
              <Menu size={22} aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      {menuOpen && (
        <Modal label="Site menu" onClose={() => setMenuOpen(false)} shade="bg-foam">
          {(close) => (
            <div data-kind="fade" className="modal-panel relative flex h-full flex-col overflow-y-auto">
              <div className="wrap flex h-[84px] shrink-0 items-center justify-between">
                <Logo size={56} />
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close menu"
                  className="grid size-12 place-items-center rounded-full bg-cream"
                >
                  <X size={22} aria-hidden="true" />
                </button>
              </div>
              <ul className="wrap my-auto py-6">
                {navLinks.map(({ id, label }) => (
                  <li key={id} className="border-b border-ink/12">
                    <a
                      href={`#${id}`}
                      onClick={() => close()}
                      className="headline flex items-center justify-between py-3.5 text-[clamp(2.4rem,11vw,4rem)]"
                    >
                      {label}
                      {active === id && <span className="size-3 rounded-full bg-matcha" aria-hidden="true" />}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="wrap flex flex-wrap items-center gap-3 pb-8">
                <PillLink href={site.orderOnline}>
                  Order online <ArrowUpRight size={18} aria-hidden="true" />
                </PillLink>
                <OpenStatus />
              </div>
            </div>
          )}
        </Modal>
      )}

      <nav
        aria-label="Quick actions"
        inert={!pastHero}
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-cream pb-[env(safe-area-inset-bottom)] transition-transform duration-300 ease-soft lg:hidden ${
          pastHero ? "" : "translate-y-full"
        }`}
      >
        <ul className="grid grid-cols-3">
          {[
            { label: "Menu", href: "#menu", Icon: UtensilsCrossed },
            { label: "Directions", href: directionsUrl, Icon: MapPin },
            { label: "Message", href: site.messenger, Icon: MessageCircle },
          ].map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex min-h-14 items-center justify-center gap-2 text-sm font-semibold active:bg-sage"
              >
                <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
