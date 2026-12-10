import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Toc from "@/components/case/Toc";
import CaseViews from "@/components/case/CaseViews";
import Rundown from "@/components/case/Rundown";
import { caseStudies, unlistedCases, getCase, isUnlisted } from "@/case-studies";
import { gradWorks } from "@/content";
import { withBase } from "@/lib/base";
import s from "@/components/case/case.module.css";

export function generateStaticParams() {
  return [...caseStudies, ...unlistedCases].map((c) => ({ slug: c.meta.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const c = getCase(slug);
  if (!c) return {};
  return isUnlisted(slug)
    ? { title: `${c.meta.title}, by Rebecca Sun`, robots: { index: false, follow: false } }
    : { title: `${c.meta.title}, by Rebecca Sun` };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const study = getCase((await params).slug);
  if (!study) notFound();
  const { meta, Body, rundown } = study;
  // Previous and next stay inside one set: the homepage works in their order, or the grad pieces in theirs.
  // A grad piece is a case study written for /grad (unlisted) that the grad page opens first for a piece.
  const gradOrder = gradWorks.flatMap((w) => (w.cases[0] ? [w.cases[0].slug] : []));
  const inGrad = isUnlisted(meta.slug) && gradOrder.includes(meta.slug);
  const order = inGrad ? gradOrder : isUnlisted(meta.slug) ? [] : caseStudies.map((c) => c.meta.slug);
  const at = order.indexOf(meta.slug);
  const prev = at > 0 ? getCase(order[at - 1]) : undefined;
  const next = at >= 0 && at < order.length - 1 ? getCase(order[at + 1]) : undefined;
  const facts = [
    { label: "Role", values: meta.role },
    { label: "Duration", values: meta.duration },
    meta.status ? { label: "Status", values: meta.status } : { label: "Scope", values: meta.scope },
    meta.tools ? { label: "Toolkit", values: meta.tools } : { label: "Outcome", values: meta.outcome ?? [] },
  ];

  return (
    <>
      <Header />
      {inGrad && (
        <a href={withBase("/grad")} className={s.back}><span aria-hidden>‹</span><span className={s.backLabel}>Grad portfolio</span></a>
      )}
      <article className={s.page}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <div
          className={s.cover}
          data-banner={meta.coverRatio ? "" : undefined}
          data-clear={meta.coverClear ? "" : undefined}
          style={{ background: meta.coverBg, aspectRatio: meta.coverRatio, ...(typeof meta.coverClear === "number" ? { "--cover-clear": `${meta.coverClear}px` } : {}) } as React.CSSProperties}
        >
          {meta.cover ? <img src={meta.cover} alt="" style={{ objectFit: meta.coverFit, objectPosition: meta.coverPosition }} /> : "Cover image"}
        </div>

        <CaseViews
          toc={<Toc sections={meta.sections} bare={!!rundown} />}
          head={
          <header className={s.head}>
            <h1 className={s.title}>{meta.title}</h1>
            {meta.concept && (
              <div className={s.concept}>
                <p className={s.eyebrow}>Central idea</p>
                <p>{meta.concept}</p>
              </div>
            )}
            <dl className={s.facts}>
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className={s.eyebrow}>{f.label}</dt>
                  {f.values.map((v) => <dd key={v}>{v}</dd>)}
                </div>
              ))}
            </dl>
            {meta.link && (
              <a href={meta.link.href} target="_blank" rel="noreferrer" className={s.linkOut}>
                {meta.link.label} <span aria-hidden>↗</span>
              </a>
            )}
          </header>
          }
          full={<Body />}
          tldr={rundown ? <Rundown rundown={rundown} /> : undefined}
        />
        {(prev || next) && (
          <nav className={s.pager} aria-label="More case studies">
            {prev ? (
              <a href={withBase(`/work/${prev.meta.slug}`)} className={s.pagerLink} aria-label={`Previous case study: ${prev.meta.title}`}>
                <span aria-hidden>←</span> {prev.meta.title}
              </a>
            ) : <span />}
            {next && (
              <a href={withBase(`/work/${next.meta.slug}`)} className={`${s.pagerLink} ${s.pagerNext}`} aria-label={`Next case study: ${next.meta.title}`}>
                {next.meta.title} <span aria-hidden>→</span>
              </a>
            )}
          </nav>
        )}
      </article>
    </>
  );
}
