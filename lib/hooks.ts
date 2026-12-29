"use client";

import { useSyncExternalStore } from "react";
import { site } from "./site";

const REDUCED = "(prefers-reduced-motion: reduce)";

function subscribeReduced(cb: () => void) {
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/** True when the visitor asks for less motion. False on the server. */
export const useReduced = () =>
  useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED).matches,
    () => false,
  );

/** Is the café open at this moment, in Manila, wherever the visitor is? */
export function isOpenAt(date: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Manila",
    hour: "numeric",
    hourCycle: "h23",
  }).formatToParts(date);
  const hour = Number(parts.find((p) => p.type === "hour")?.value);
  return hour >= site.hours.open && hour < site.hours.close;
}

function subscribeClock(cb: () => void) {
  const timer = setInterval(cb, 20_000);
  document.addEventListener("visibilitychange", cb);
  return () => {
    clearInterval(timer);
    document.removeEventListener("visibilitychange", cb);
  };
}

/** null until the browser takes over, then true or false. */
export const useOpenNow = () =>
  useSyncExternalStore<boolean | null>(
    subscribeClock,
    () => isOpenAt(new Date()),
    () => null,
  );
