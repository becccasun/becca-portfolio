"use client";
import { useEffect, useState } from "react";
import s from "./case.module.css";

// Sticky contents list; the section in view is highlighted.
// `bare` drops the "Contents" label, for pages where the Full story / TL;DR switch sits in its place.
export default function Toc({ sections, bare }: { sections: { id: string; title: string }[]; bare?: boolean }) {
  const [active, setActive] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-20% 0px -70% 0px" }
    );
    sections.forEach((x) => {
      const el = document.getElementById(x.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [sections]);

  return (
    <nav className={s.toc} aria-label="Contents">
      {!bare && <p className={s.eyebrow}>Contents</p>}
      <ol>
        {sections.map((x) => (
          <li key={x.id}>
            <a href={`#${x.id}`} className={active === x.id ? s.active : undefined}>{x.title}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
