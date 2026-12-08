"use client";
import { useState } from "react";
import s from "./blocks.module.css";

type Theme = { label: string; notes: { who: string; text: string }[] };

// An affinity board rebuilt as text: one row per theme, with the notes sorted under that theme beside the label.
// Only the first few themes show their notes at once; a button under the board opens the others.
export default function AffinityBoard({ themes, first = 3, caption }: { themes: Theme[]; first?: number; caption?: string }) {
  const [open, setOpen] = useState(false);
  const shown = open ? themes : themes.slice(0, first);
  const rest = themes.length - first;

  return (
    <figure className={`${s.media} ${s.wide}`}>
      <div className={s.board}>
        {shown.map((t) => (
          <section key={t.label} className={s.boardRow}>
            <header className={s.boardTheme}>
              <h3>{t.label}</h3>
              <p>{t.notes.length === 1 ? "1 note" : `${t.notes.length} notes`}</p>
            </header>
            <ul className={s.boardNotes}>
              {t.notes.map((n) => (
                <li key={n.text}>
                  <blockquote>{n.text}</blockquote>
                  <span>{n.who}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      {rest > 0 && (
        <button type="button" className={s.boardMore} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Show fewer themes" : `Show ${rest} more themes`}
          <span aria-hidden>{open ? "↑" : "↓"}</span>
        </button>
      )}
      {caption && <figcaption className={s.caption}>{caption}</figcaption>}
    </figure>
  );
}
