/** Small line drawings that sit next to the logo's own bowl, whisk and sparkles. */
type Props = { className?: string };

export const SPARK =
  "M12 1.5c1 6.4 3.7 9.3 9.5 10.5-5.8 1.2-8.5 4.1-9.5 10.5-1-6.4-3.7-9.3-9.5-10.5C8.3 10.8 11 7.9 12 1.5Z";

export function Sparkle({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d={SPARK} />
    </svg>
  );
}

export function Sprig({ className }: Props) {
  return (
    <svg
      viewBox="0 0 120 200"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M58 196C52 140 56 84 74 22" />
      {[
        "M74 22c-9-7-11-14-7-20 8 3 11 10 7 20Z",
        "M66 56c-18 1-29-7-33-22 17-1 29 6 33 22Z",
        "M68 50c6-16 17-23 33-22-2 16-14 25-33 22Z",
        "M59 96C39 98 25 89 19 71c20-2 35 7 40 25Z",
        "M61 88c7-19 21-28 41-26-3 20-18 30-41 26Z",
        "M56 142c-21 2-37-7-44-26 22-3 38 7 44 26Z",
        "M56 132c8-20 23-30 45-28-4 21-20 32-45 28Z",
      ].map((d) => (
        <path key={d} d={d} />
      ))}
      <path d="M66 56 46 42M68 50l20-13M59 96 35 80M61 88l26-16M56 142l-28-17M56 132l29-17" strokeWidth="1.2" />
    </svg>
  );
}

/** Whisk head pointing down, handle up. Drawn around x = 100. */
export function WhiskPaths() {
  return (
    <>
      <rect x="90" y="14" width="20" height="34" rx="9" fill="currentColor" stroke="none" />
      <path d="M88 52h24" strokeWidth="4" />
      <path d="M90 56c-13 16-15 34-6 50M96 56c-7 17-8 34-3 52M104 56c7 17 8 34 3 52M110 56c13 16 15 34 6 50M100 56v53" />
    </>
  );
}

export function Whisk({ className }: Props) {
  return (
    <svg
      viewBox="70 8 60 108"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <WhiskPaths />
    </svg>
  );
}
