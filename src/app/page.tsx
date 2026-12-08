import type { Metadata } from "next";
import { heroBand, site, works } from "@/content";
import Header from "@/components/Header";
import HeroCanvas from "@/components/HeroCanvas";
// Stamps are set aside for now (StampRow + Stamp still in components/); the hero is the zine field.
import ZineField from "@/components/ZineField";
import ComingSoonCard from "@/components/ComingSoonCard";
import HoverClip from "@/components/HoverClip";
import Reveal from "@/components/Reveal";
import s from "./page.module.css";
import { withBase } from "@/lib/base";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Header />
      <Reveal />

      <main className={s.main}>
        {/* Hero */}
        <section className={s.hero}>
          {/* The hero is all zine; the tagline stays for search engines and screen readers */}
          <h1 className="sr-only">{heroBand.tagline}</h1>
          <div className={s.grid} aria-hidden />
          <div className={s.heroBg}><HeroCanvas /></div>
          <div className={s.zines}><ZineField /></div>
          <div className={s.heroRow}>
            {(site.heroLead || site.heroBody) && (
              <div className={s.heroText}>
                {site.heroLead && <p className="t30 revealLoad" style={{ color: "var(--ink)" }}>{site.heroLead}</p>}
                {site.heroBody && (
                  <p className="t30 revealLoad" style={{ color: "var(--muted)", "--d": "0.08s" } as React.CSSProperties}>{site.heroBody}</p>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Works: two-column thumbnail + title grid, same format as the live homepage. Not linked yet. */}
        {/* The works sheet slides up over the pinned hero like a drawer */}
        <div className={s.sheet}>
        <section id="work" className={s.works}>
          {works.map((w) => {
            const inner = (
              <>
                {w.image && w.video ? <HoverClip src={w.image} clip={w.video} alt="" className={s.workThumb} /> : w.image ? <img src={withBase(w.image)} alt="" className={s.workThumb} style={w.fit ? { objectFit: w.fit, background: w.bg, padding: w.pad, boxSizing: "border-box" } : undefined} /> : <div className={s.workThumb} aria-hidden />}
                {w.kicker && <p className={s.workKicker}>{w.kicker}</p>}
                <h2 className={s.workTitle}>{w.title}</h2>
                {w.blurb && <p className={s.workBlurb}>{w.blurb}</p>}
              </>
            );
            return w.comingSoon ? (
              <ComingSoonCard key={w.title} className={`reveal ${s.work}`}>{inner}</ComingSoonCard>
            ) : (
              <a key={w.title} href={withBase(`/work/${w.slug}`)} className={`reveal ${s.work}`}>{inner}</a>
            );
          })}
        </section>
        </div>
      </main>

    </>
  );
}
