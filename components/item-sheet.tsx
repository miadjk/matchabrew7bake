"use client";

import { useDragControls } from "motion/react";
import * as m from "motion/react-m";
import { ArrowUpRight, Clock, X } from "lucide-react";
import { useState } from "react";
import { peso, type Pick, type Product } from "@/lib/menu";
import { site } from "@/lib/site";
import { useReduced } from "@/lib/hooks";
import { Modal } from "./modal";
import { Photo } from "./photo";
import { PillLink } from "./ui";

export function SizeToggle({
  product,
  size,
  onChange,
}: {
  product: Product;
  size: number;
  onChange: (index: number) => void;
}) {
  if (product.sizes.length < 2) return null;
  return (
    <div role="group" aria-label={`Size for ${product.name}`} className="flex rounded-full bg-foam">
      {product.sizes.map((s, i) => (
        <button
          key={s.label}
          type="button"
          aria-pressed={i === size}
          onClick={() => onChange(i)}
          className={`min-h-11 flex-1 rounded-full px-3 text-sm font-semibold transition-colors duration-200 ${
            i === size ? "bg-matcha" : "hover:bg-sage"
          }`}
        >
          {s.label}
        </button>
      ))}
    </div>
  );
}

export const SoldOutTag = ({ className = "" }) => (
  <span className={`rounded-full bg-blush px-2.5 py-1 text-xs font-semibold text-ink ${className}`}>Sold out</span>
);

/** Larger view of one item. Bottom sheet on phones, centered card on bigger screens. */
export function ItemSheet({ pick, onClose }: { pick: Pick; onClose: () => void }) {
  const { product } = pick;
  const [size, setSize] = useState(pick.size);
  const reduced = useReduced();
  const drag = useDragControls();
  const variant = product.sizes[size];

  return (
    <Modal label={product.name} onClose={onClose}>
      {(close) => (
        <div className="pointer-events-none flex h-full items-end justify-center md:items-center md:p-8">
          <div className="modal-panel pointer-events-auto relative w-full md:max-w-3xl">
            <m.div
              drag={reduced ? false : "y"}
              dragControls={drag}
              dragListener={false}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.7 }}
              onDragEnd={(_, info) => {
                if (info.offset.y > 110 || info.velocity.y > 600) close();
              }}
              className="max-h-[92dvh] overflow-y-auto rounded-t-[28px] bg-cream shadow-lift md:grid md:grid-cols-2 md:rounded-[28px]"
            >
              <div className="relative">
                <div
                  className="absolute inset-x-0 top-0 z-10 flex h-12 touch-none justify-center pt-2.5 md:hidden"
                  onPointerDown={(e) => drag.start(e)}
                  aria-hidden="true"
                >
                  <span className="h-1.5 w-12 rounded-full bg-cream shadow-soft" />
                </div>
                {variant.image && (
                  <Photo
                    src={variant.image}
                    alt={`${product.name}, from our ${product.category} menu`}
                    sizes="(min-width: 768px) 384px, 100vw"
                    className="aspect-square max-h-[52dvh] w-full md:aspect-auto md:h-full md:max-h-none md:min-h-[460px]"
                  />
                )}
              </div>
              <div className="flex flex-col p-6 pb-8 md:p-9">
                <p className="text-sm font-medium text-ink/85">{product.category}</p>
                <h3 className="headline mt-2 text-4xl md:text-5xl">{product.name}</h3>
                <p className="mt-4 flex items-center gap-3 text-2xl font-semibold" aria-live="polite">
                  {peso(variant.price)} {variant.soldOut && <SoldOutTag />}
                </p>
                {product.note && (
                  <p className="mt-3 flex items-center gap-2 text-[15px]">
                    <Clock size={16} className="shrink-0 text-leaf" aria-hidden="true" /> {product.note}
                  </p>
                )}
                {product.sizes.length > 1 && (
                  <div className="mt-6">
                    <SizeToggle product={product} size={size} onChange={setSize} />
                  </div>
                )}
                <div className="mt-8 md:mt-auto md:pt-8">
                  <PillLink href={site.orderOnline} className="w-full">
                    Order online <ArrowUpRight size={18} aria-hidden="true" />
                  </PillLink>
                </div>
              </div>
            </m.div>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-3 top-3 z-20 grid size-11 place-items-center rounded-full bg-cream shadow-soft"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}
