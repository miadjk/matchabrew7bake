import { SPARK, WhiskPaths } from "./art";

/** Runs before first paint: show the loader once per session, never with reduced motion. */
const script = `try{if(!sessionStorage.getItem("mbb-seen")&&!location.hash&&!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.setAttribute("data-loader","");sessionStorage.setItem("mbb-seen","1")}}catch(e){}`;

export function LoaderScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}

export function Loader() {
  return (
    <div className="loader pointer-events-none fixed inset-0 z-[100] place-items-center bg-foam text-ink" aria-hidden="true">
      <svg viewBox="0 0 200 190" className="w-44" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <defs>
          <clipPath id="loader-bowl">
            <path d="M34 98h132c0 36-24 62-52 66H86C58 160 34 134 34 98Z" />
          </clipPath>
        </defs>
        <g className="loader-whisk">
          <WhiskPaths />
        </g>
        <g clipPath="url(#loader-bowl)" stroke="none">
          <path className="loader-tea" fill="#a9c47f" d="M20 112c14-6 26-6 40 0s26 6 40 0 26-6 40 0 26 6 40 0v60H20Z" />
        </g>
        <path d="M28 98h144M34 98c0 36 24 62 52 66h28c28-4 52-30 52-66" />
        <path d="M84 170h32" strokeWidth="7" />
        <g fill="currentColor" stroke="none">
          <g transform="translate(150 34)"><path className="loader-spark" d={SPARK} /></g>
          <g transform="translate(18 52) scale(.8)"><path className="loader-spark" d={SPARK} /></g>
        </g>
      </svg>
    </div>
  );
}
