"use client";
import { useRef, useState } from "react";
import { moreWorks } from "@/content";
import { withBase } from "@/lib/base";
import s from "./MoreWork.module.css";

// A disclosure under the works grid: one button that opens a list of links to the older projects.
// While closed, the list is visibility: hidden, so Tab and screen readers skip its links.
export default function MoreWork() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  return (
    <div
      className={s.more}
      data-open={open}
      onKeyDown={(e) => {
        // Escape from inside the list closes it and hands focus back to the button
        if (e.key === "Escape" && open && (e.target as HTMLElement).closest(`.${s.panel}`)) {
          setOpen(false);
          button.current?.focus();
        }
      }}
    >
      <button ref={button} type="button" className={s.toggle} aria-expanded={open} aria-controls="more-work-list" onClick={() => setOpen(!open)}>
        More work
        <svg className={s.chevron} width="14" height="14" viewBox="0 0 14 14" aria-hidden>
          <path d="M3 5.25 7 9.25l4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div className={s.panel}>
        <ul id="more-work-list" className={s.list}>
          {moreWorks.map((w) => (
            <li key={w.slug}>
              <a href={withBase(`/work/${w.slug}`)} className={s.row}>
                <span className={s.title}>{w.title}</span>
                <span className={s.blurb}>{w.blurb}</span>
                <span className={s.kicker}>{w.kicker}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
