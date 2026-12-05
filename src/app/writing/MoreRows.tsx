"use client";

import { useRef, useState, type ReactNode } from "react";
import s from "./writing.module.css";

// Holds the articles after the first three. Closed, the block shows the top of the next article
// under a fade; the button opens the block to its full height and closes it again.
export default function MoreRows({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const clip = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  const toggle = () => {
    const el = clip.current;
    if (!el) return;
    // Height runs between the closed peek (from CSS) and a measured pixel value, since "auto" can't animate
    el.style.height = `${el.scrollHeight}px`;
    if (open) {
      void el.offsetHeight;
      el.style.height = "";
      // Closing from far down the list would leave the reader in the middle of whatever follows
      const top = button.current?.getBoundingClientRect().top ?? 0;
      if (top > window.innerHeight * 0.6) {
        const first = el.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: Math.max(0, first - window.innerHeight * 0.5), behavior: "smooth" });
      }
    }
    setOpen(!open);
  };

  return (
    <div className={s.more} data-open={open}>
      <div
        id="more-writing"
        ref={clip}
        className={s.clip}
        inert={!open}
        onTransitionEnd={(e) => {
          if (open && e.target === clip.current && e.propertyName === "height") clip.current.style.height = "auto";
        }}
      >
        {children}
      </div>
      <button ref={button} type="button" className={s.toggle} aria-expanded={open} aria-controls="more-writing" onClick={toggle}>
        {open ? "Show less" : "Show more"}
        <svg className={s.chevron} viewBox="0 0 12 12" width="12" height="12" aria-hidden>
          <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
