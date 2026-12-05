import type { Metadata } from "next";
import Header from "@/components/Header";
import HoverClip from "@/components/HoverClip";
import { gradStatement, gradWorks } from "@/content";
import { withBase } from "@/lib/base";
import s from "./grad.module.css";

// Shared by link with graduate programs: not in the nav or the sitemap, and not indexed.
export const metadata: Metadata = {
  title: "Rebecca Sun, Graduate Portfolio",
  description: "Projects selected for graduate school applications.",
  robots: { index: false, follow: false },
};

export default function GradPage() {
  return (
    <>
      <Header />
      <main className={s.page}>
        <header className={s.head}>
          <h1 className={s.heading}>Graduate school portfolio</h1>
          <p className={s.lead}>Rebecca Sun, User Experience Design at the University of Michigan</p>
          {gradStatement && <p className={s.statement}>{gradStatement}</p>}
        </header>

        <ol className={s.list}>
          {gradWorks.filter((w) => w.cases.length > 0).map((w) => {
            const first = w.cases[0];
            const thumb = w.image && w.video ? (
              <HoverClip src={w.image} clip={w.video} alt="" className={s.thumb} />
            ) : w.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={withBase(w.image)} alt="" className={s.thumb} style={w.fit ? { objectFit: w.fit } : undefined} />
            ) : (
              <div className={s.thumb} aria-hidden />
            );
            return (
              <li key={w.title} className={s.row}>
                {first ? <a href={withBase(`/work/${first.slug}`)} tabIndex={-1} aria-hidden>{thumb}</a> : thumb}
                <div className={s.body}>
                  <h2 className={s.title}>{w.title}</h2>
                  <p className={s.field}>{w.detail ? `${w.field}, ${w.detail}` : w.field}</p>
                  <p className={s.blurb}>{w.blurb}</p>
                  <p className={s.links}>
                    {w.cases.map((c) => (
                      <a key={c.slug} href={withBase(`/work/${c.slug}`)}>{c.label} <span aria-hidden>→</span></a>
                    ))}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </main>
    </>
  );
}
