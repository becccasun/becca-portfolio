"use client";

import { useState } from "react";
import type { FeedItem } from "@/lib/feed-parse";
import s from "./Feed.module.css";

const FIRST = 5;

function label(it: FeedItem): string {
  if (it.source === "substack") return it.kind === "note" ? "Substack note" : "Restacked on Substack";
  return it.kind === "post" ? "Posted on X" : "Reposted on X";
}

/** "Nov 29", with the year once the entry is from an earlier one. Fixed to UTC so server and browser agree. */
function day(iso: string, thisYear: number): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: d.getUTCFullYear() === thisYear ? undefined : "numeric", timeZone: "UTC" });
}

/** Recent Substack notes, restacks and X posts. Shows the newest few, with the older ones one press away. */
export default function Feed({ items, year }: { items: FeedItem[]; year: number }) {
  const [open, setOpen] = useState(false);
  const shown = open ? items : items.slice(0, FIRST);
  const more = items.length - FIRST;

  return (
    <>
      <ul className={s.list}>
        {shown.map((it) => (
          <li key={it.id}>
            <a href={it.href} target="_blank" rel="noreferrer" className={s.row}>
              <span className={s.kind}>
                {label(it)}
                {it.author && <span className={s.author}>{it.author}</span>}
              </span>
              <span className={s.body}>
                {it.title && <span className={s.title}>{it.title}</span>}
                {it.text && <span className={s.text}>{it.text}</span>}
                {it.images.length > 0 && (
                  <span className={s.images}>
                    {it.images.map((im) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={im.src} src={im.src} alt="" loading="lazy" style={{ aspectRatio: `${im.width} / ${im.height}` }} />
                    ))}
                  </span>
                )}
              </span>
              <time className={s.date} dateTime={it.date}>{day(it.date, year)}</time>
            </a>
          </li>
        ))}
      </ul>
      {more > 0 && (
        <button type="button" className={s.more} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Show fewer" : `Show ${more} older`}
        </button>
      )}
    </>
  );
}
