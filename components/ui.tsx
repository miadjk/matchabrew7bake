import Image from "next/image";
import type { CSSProperties, ComponentProps, ReactNode } from "react";
import { site } from "@/lib/site";

const pill =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold transition duration-200 ease-soft active:scale-[.97] motion-safe:hover:-translate-y-0.5";

export const pillSolid = `${pill} bg-leaf text-white hover:bg-[#496a36] hover:shadow-lift`;
export const pillLine = `${pill} border border-ink/30 text-ink hover:border-ink hover:bg-white/50`;

type LinkProps = ComponentProps<"a"> & { variant?: "solid" | "line" };

export function PillLink({ variant = "solid", className = "", href = "", ...rest }: LinkProps) {
  const external = href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a href={href} className={`${variant === "solid" ? pillSolid : pillLine} ${className}`} {...external} {...rest} />
  );
}

/** Section headline. Each entry in `lines` slides up in turn. */
export function Headline({
  lines,
  className = "",
  id,
}: {
  lines: string[];
  className?: string;
  id?: string;
}) {
  return (
    <h2 id={id} data-lines="" className={`headline h-section ${className}`}>
      {lines.map((line, i) => (
        <span className="line" key={line}>
          <span style={{ "--i": i } as CSSProperties}>{line} </span>
        </span>
      ))}
    </h2>
  );
}

export function Intro({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p data-reveal="" className={`max-w-md text-balance text-lg leading-relaxed text-ink/90 ${className}`}>
      {children}
    </p>
  );
}

/** The real logo file, cropped to its circle. */
export function Logo({ size, className = "" }: { size: number; className?: string }) {
  return (
    <Image
      src="/brand/logo.jpg"
      alt={`${site.name} logo`}
      width={size}
      height={size}
      loading="eager"
      className={`rounded-full bg-white ring-1 ring-ink/15 ${className}`}
    />
  );
}
