"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  label: string;
  onClose: () => void;
  onKey?: (key: string) => void;
  shade?: string;
  /** Receives a close function that plays the exit animation first. */
  children: (close: () => void) => ReactNode;
};

/** Native dialog: focus stays inside, Escape closes, the page behind is inert. */
export function Modal({ label, onClose, onKey, shade = "bg-ink/35", children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [closing, setClosing] = useState(false);
  const done = useRef(onClose);
  useEffect(() => {
    done.current = onClose;
  });

  useEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement as HTMLElement | null;
    dialog?.showModal();
    return () => {
      dialog?.close();
      opener?.focus({ preventScroll: true });
    };
  }, []);

  const close = () => setClosing(true);

  useEffect(() => {
    if (!closing) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(() => done.current(), calm ? 0 : 190);
    return () => clearTimeout(timer);
  }, [closing]);

  return (
    <dialog
      ref={ref}
      className="modal"
      data-closing={closing || undefined}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onKeyDown={(e) => onKey?.(e.key)}
    >
      <div className={`modal-shade absolute inset-0 ${shade}`} onClick={close} aria-hidden="true" />
      {children(close)}
    </dialog>
  );
}
