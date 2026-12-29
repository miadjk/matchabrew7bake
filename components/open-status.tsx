"use client";

import { site } from "@/lib/site";
import { useOpenNow } from "@/lib/hooks";

export function OpenStatus({ className = "" }: { className?: string }) {
  const open = useOpenNow();
  return (
    <span
      className={`inline-flex min-h-9 items-center gap-2.5 rounded-full bg-cream px-4 text-sm font-semibold text-ink ${className}`}
    >
      <span className="relative flex size-2.5" aria-hidden="true">
        {open && <span className="absolute inset-0 rounded-full bg-leaf motion-safe:animate-ping" />}
        <span className={`relative size-2.5 rounded-full ${open === false ? "bg-ink/40" : "bg-leaf"}`} />
      </span>
      {open === null
        ? "Open daily from 11 AM"
        : open
          ? "Open now"
          : `Closed, opens ${site.hours.opensLabel}`}
    </span>
  );
}
