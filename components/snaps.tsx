"use client";

import { ArrowUpRight, ChevronLeft, ChevronRight, Sparkles, X } from "lucide-react";
import { animate, useMotionValue, useTransform } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import { useEffect, useRef, useState, type RefObject } from "react";
import { snaps } from "@/lib/gallery";
import { useReduced } from "@/lib/hooks";
import { site } from "@/lib/site";
import { Modal } from "./modal";
import { Photo } from "./photo";
import { Headline, Intro, PillLink, pillLine } from "./ui";

type Snap = (typeof snaps)[number];

const ratio = (s: Snap) => (/wall-frames|hot-cup/.test(s.src) ? "aspect-square" : "aspect-[3/4]");

function Polaroid({ snap, sizes, tape = 0 }: { snap: Snap; sizes: string; tape?: number }) {
  return (
    <span className="relative block rounded-[6px] bg-[#fffefa] p-2.5 pb-0 shadow-soft">
      <span
        aria-hidden="true"
        className="absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 bg-blush/85"
        style={{ rotate: `${tape}deg` }}
      />
      <Photo src={snap.src} alt={snap.alt} sizes={sizes} className={`${ratio(snap)} rounded-[3px]`} />
      <span className="block py-2 text-center font-hand text-[1.45rem] leading-tight">{snap.caption}</span>
    </span>
  );
}

/* ---------- Desktop wall ---------- */

let stackTop = 20;

function WallPhoto({
  snap,
  index,
  wall,
  tidy,
  still,
  onOpen,
  onMoved,
}: {
  snap: Snap;
  index: number;
  wall: RefObject<HTMLDivElement | null>;
  tidy: number;
  still: boolean;
  onOpen: () => void;
  onMoved: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const dragged = useRef(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  useEffect(() => {
    if (!tidy) return;
    const spring = { type: "spring", stiffness: 170, damping: 22 } as const;
    animate(x, 0, spring);
    animate(y, 0, spring);
  }, [tidy, x, y]);

  return (
    <m.div
      ref={ref}
      drag={!still}
      dragConstraints={wall}
      dragElastic={0.08}
      dragMomentum={false}
      initial={false}
      style={{ x, y, left: `${snap.x}%`, top: `${snap.y}%`, width: `${snap.w}%` }}
      className={`absolute ${still ? "" : "cursor-grab active:cursor-grabbing"}`}
      onPointerDown={() => {
        dragged.current = false;
        if (ref.current) ref.current.style.zIndex = String(++stackTop);
      }}
      onDragStart={() => {
        dragged.current = true;
        onMoved();
      }}
    >
      <button
        type="button"
        onClick={() => {
          if (!dragged.current) onOpen();
          dragged.current = false;
        }}
        aria-label={`${snap.caption}. Open photo: ${snap.alt}`}
        className="block w-full cursor-[inherit] text-left transition-transform duration-300 ease-soft motion-safe:hover:scale-[1.03]"
        style={{ rotate: `${snap.tilt}deg` }}
      >
        <Polaroid snap={snap} sizes="290px" tape={index % 2 ? 4 : -5} />
      </button>
    </m.div>
  );
}

function Wall({ onOpen, still }: { onOpen: (i: number) => void; still: boolean }) {
  const wall = useRef<HTMLDivElement>(null);
  const [tidy, setTidy] = useState(0);
  const [messy, setMessy] = useState(false);
  return (
    <div ref={wall} className="relative hidden aspect-[1/1.04] lg:block">
      {snaps.map((s, i) => (
        <WallPhoto
          key={s.src}
          snap={s}
          index={i}
          wall={wall}
          tidy={tidy}
          still={still}
          onOpen={() => onOpen(i)}
          onMoved={() => setMessy(true)}
        />
      ))}
      <div className="absolute bottom-[7%] right-[1%] w-[21%]">
        {!still && (
          <>
            <p className="font-hand text-[1.7rem] leading-tight">go on, move them around</p>
            <button
              type="button"
              disabled={!messy}
              onClick={() => {
                setTidy((n) => n + 1);
                setMessy(false);
              }}
              className={`${pillLine} mt-4 min-h-11! bg-cream disabled:pointer-events-none disabled:opacity-60`}
            >
              <Sparkles size={16} aria-hidden="true" /> Tidy up
            </button>
          </>
        )}
      </div>
    </div>
  );
}

/* ---------- Phone stack ---------- */

function StackCard({
  snap,
  depth,
  index,
  onNext,
  onOpen,
}: {
  snap: Snap;
  depth: number;
  index: number;
  onNext: () => void;
  onOpen: () => void;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 220], [-10, 10]);
  const dragged = useRef(false);
  const top = depth === 0;

  // Back in the pile: be ready for the next time around.
  useEffect(() => {
    if (!top) x.set(0);
  }, [top, x]);

  return (
    <m.div
      drag={top ? "x" : false}
      dragSnapToOrigin
      dragElastic={0.9}
      initial={false}
      style={{ x, rotate, zIndex: 10 - depth }}
      className={`absolute inset-x-0 top-3 mx-auto w-[min(70vw,300px)] ${top ? "" : "pointer-events-none"}`}
      onPointerDown={() => {
        dragged.current = false;
      }}
      onDragStart={() => {
        dragged.current = true;
      }}
      onDragEnd={(_, info) => {
        if (Math.abs(info.offset.x) < 70 && Math.abs(info.velocity.x) < 450) return;
        const side = Math.sign(info.offset.x || info.velocity.x);
        animate(x, side * innerWidth, { duration: 0.22, ease: "easeOut" });
        setTimeout(onNext, 190);
      }}
    >
      <button
        type="button"
        tabIndex={top ? 0 : -1}
        aria-hidden={!top}
        aria-label={`${snap.caption}. Open photo: ${snap.alt}`}
        onClick={() => {
          if (!dragged.current) onOpen();
          dragged.current = false;
        }}
        className="block w-full text-left transition-[transform,opacity] duration-300 ease-soft"
        style={{
          transform: `translateY(${depth * 10}px) rotate(${top ? snap.tilt / 2 : snap.tilt * 1.6}deg) scale(${1 - depth * 0.03})`,
          opacity: depth > 2 ? 0 : 1,
        }}
      >
        <Polaroid snap={snap} sizes="300px" tape={index % 2 ? 4 : -5} />
      </button>
    </m.div>
  );
}

function Stack({ onOpen }: { onOpen: (i: number) => void }) {
  const [first, setFirst] = useState(0);
  const n = snaps.length;
  const go = (step: number) => setFirst((f) => (f + step + n) % n);
  return (
    <div>
      <div className="relative h-[calc(min(70vw,300px)*1.334+92px)]">
        {[3, 2, 1, 0].map((depth) => {
          const i = (first + depth) % n;
          return (
            <StackCard
              key={snaps[i].src}
              snap={snaps[i]}
              index={i}
              depth={depth}
              onNext={() => go(1)}
              onOpen={() => onOpen(i)}
            />
          );
        })}
      </div>
      <div className="mt-4 flex items-center justify-center gap-5">
        <Arrow dir={-1} onClick={() => go(-1)} />
        <p className="min-w-16 text-center text-[15px] font-medium tabular-nums" aria-live="polite">
          {first + 1} of {n}
        </p>
        <Arrow dir={1} onClick={() => go(1)} />
      </div>
    </div>
  );
}

function Arrow({ dir, onClick, className = "" }: { dir: 1 | -1; onClick: () => void; className?: string }) {
  const Icon = dir > 0 ? ChevronRight : ChevronLeft;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir > 0 ? "Next photo" : "Previous photo"}
      className={`grid size-12 place-items-center rounded-full bg-sage transition active:scale-95 hover:bg-matcha ${className}`}
    >
      <Icon size={22} aria-hidden="true" />
    </button>
  );
}

/** With reduced motion there is no dragging, just a row to scroll. */
function Row({ onOpen }: { onOpen: (i: number) => void }) {
  return (
    <div className="swipe -mx-5 gap-5 px-5 pb-6 pt-5 md:-mx-9 md:px-9">
      {snaps.map((s, i) => (
        <button
          key={s.src}
          type="button"
          onClick={() => onOpen(i)}
          aria-label={`${s.caption}. Open photo: ${s.alt}`}
          className="w-[66vw] max-w-[280px] shrink-0 snap-center self-start text-left"
        >
          <Polaroid snap={s} sizes="280px" />
        </button>
      ))}
    </div>
  );
}

/* ---------- Lightbox ---------- */

function Lightbox({ start, onClose, still }: { start: number; onClose: () => void; still: boolean }) {
  const [index, setIndex] = useState(start);
  const [loaded, setLoaded] = useState("");
  const n = snaps.length;
  const go = (step: number) => setIndex((i) => (i + step + n) % n);
  const snap = snaps[index];
  return (
    <Modal
      label="Photo viewer"
      onClose={onClose}
      shade="bg-cream/97"
      onKey={(key) => {
        if (key === "ArrowRight") go(1);
        if (key === "ArrowLeft") go(-1);
      }}
    >
      {(close) => (
        <div data-kind="fade" className="modal-panel pointer-events-none relative flex h-full flex-col items-center justify-center gap-4 p-4 md:p-8">
          <m.div
            key={snap.src}
            drag={still ? false : "x"}
            dragSnapToOrigin
            dragElastic={0.6}
            initial={false}
            onDragEnd={(_, info) => {
              if (Math.abs(info.offset.x) > 60 || Math.abs(info.velocity.x) > 450) go(info.offset.x < 0 ? 1 : -1);
            }}
            className="fade-in pointer-events-auto relative grid min-h-0 place-items-center w-full max-w-3xl flex-1"
          >
            {loaded !== snap.src && (
              <span className="shimmer absolute aspect-[3/4] h-full max-w-full rounded-[28px]" aria-hidden="true" />
            )}
            <Image
              src={snap.src}
              alt={snap.alt}
              fill
              sizes="(min-width: 768px) 768px, 100vw"
              draggable={false}
              onLoad={() => setLoaded(snap.src)}
              className="object-contain"
            />
          </m.div>
          <div className="pointer-events-auto flex w-full max-w-md items-center justify-between gap-3">
            <Arrow dir={-1} onClick={() => go(-1)} />
            <p className="text-center font-hand text-[1.7rem] leading-tight" aria-live="polite">
              {snap.caption}
            </p>
            <Arrow dir={1} onClick={() => go(1)} />
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close photo"
            className="pointer-events-auto absolute right-4 top-4 grid size-12 place-items-center rounded-full bg-sage hover:bg-matcha"
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>
      )}
    </Modal>
  );
}

export function Snaps() {
  const [open, setOpen] = useState<number | null>(null);
  const reduced = useReduced();
  return (
    <section id="snaps" aria-labelledby="snaps-title" className="dotted overflow-hidden bg-cream py-20 md:py-28">
      <div className="wrap">
        <Headline id="snaps-title" lines={["Snaps & memories"]} />
        <Intro className="mt-4">Little moments from the shop. Tap one to see it bigger.</Intro>
        <div className="mt-10 lg:mt-12">
          <div className="lg:hidden">{reduced ? <Row onOpen={setOpen} /> : <Stack onOpen={setOpen} />}</div>
          <Wall onOpen={setOpen} still={reduced} />
        </div>
        <div data-reveal="" className="mt-12 flex justify-center lg:mt-4">
          <PillLink href={site.facebook}>
            Tag us in your snaps <ArrowUpRight size={18} aria-hidden="true" />
          </PillLink>
        </div>
      </div>
      {open !== null && <Lightbox start={open} onClose={() => setOpen(null)} still={reduced} />}
    </section>
  );
}
