"use client";

import Image from "next/image";
import { useState } from "react";
import { cutoutZoom } from "@/lib/menu";

type Props = {
  src: string;
  alt: string;
  sizes: string;
  preload?: boolean;
  /** Shapes the frame. The frame reserves the space, so give it an aspect ratio. */
  className?: string;
  imageClassName?: string;
};

/** A photo in a fixed frame, with a pale green shimmer until it arrives. */
export function Photo({ src, alt, sizes, preload, className = "", imageClassName = "" }: Props) {
  const [loaded, setLoaded] = useState<string | null>(null);
  const zoom = cutoutZoom(src);
  return (
    <span
      className={`relative isolate block overflow-hidden ${loaded === src ? "bg-sage" : "shimmer"} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        quality={70}
        preload={preload}
        fetchPriority={preload ? "high" : undefined}
        draggable={false}
        onLoad={() => setLoaded(src)}
        onError={() => setLoaded(src)}
        className={`object-cover ${zoom ? "mix-blend-multiply" : ""} ${imageClassName}`}
        style={zoom ? { scale: zoom } : undefined}
      />
    </span>
  );
}
