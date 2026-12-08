"use client";
import { useState } from "react";
import s from "./blocks.module.css";

type Step = {
  label: string;
  src: string;
  title: string;
  note?: string;
  /** how far the phone is enlarged, and which height of the screen (0 to 1) sits at the centre of the stage */
  zoom?: { scale: number; at: number; x?: number };
  /** lines that run from the edge of the phone to a short note; y is a height on the screen, 0 to 1 */
  callouts?: { y: number; text: string }[];
  /** outlines drawn on the screen itself, as fractions of the screen */
  boxes?: { x: number; y: number; w: number; h: number }[];
};

// A slide deck over phone screens: each step names a screen, zooms the phone to one part of the screen,
// outlines the element in question and runs a line from the phone to a note about that element.
// frame "phone" stands a phone in the middle of the stage with notes to the right. frame "wide" is for desktop
// screens: a window on the right that the screenshot pans and zooms inside, with notes to the left.
export default function ScreenCallouts({ steps, ar, frame = "phone", subject = "Screen", caption }: { steps: Step[]; ar?: number; frame?: "phone" | "wide"; subject?: string; caption?: string }) {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((n) => (n + d + steps.length) % steps.length);
  const cur = steps[i];
  const srcs = [...new Set(steps.map((st) => st.src))];
  const wide = frame === "wide";
  const scale = cur.zoom?.scale ?? 1;
  // a wide screenshot never leaves a gap inside the window: the focus point is held far enough from each edge
  const hold = (v: number) => (wide ? Math.min(Math.max(v, 0.5 / scale), 1 - 0.5 / scale) : v);
  const vars = { "--s": scale, "--f": hold(cur.zoom?.at ?? 0.5), "--fx": hold(cur.zoom?.x ?? 0.5), "--ar": ar ?? (wide ? 16 / 10 : 786 / 1704) } as React.CSSProperties;
  const shots = (
    <>
      {srcs.map((src) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={src} src={src} alt={src === cur.src ? `${subject}: ${cur.label}` : ""} className={src === cur.src ? s.phoneOn : undefined} />
      ))}
      {steps.map((st, n) => st.boxes?.map((b, k) => (
        <span
          key={`${st.label}-${k}`}
          className={`${s.phoneBox} ${n === i ? s.calloutOn : ""}`}
          style={{ left: `${b.x * 100}%`, top: `${b.y * 100}%`, width: `${b.w * 100}%`, height: `${b.h * 100}%` }}
        />
      )))}
    </>
  );

  return (
    <figure className={`${s.media} ${s.wide}`}>
      <div className={s.slideNav}>
        <ol className={s.slideTabs}>
          {steps.map((st, n) => (
            <li key={st.label}>
              <button type="button" className={n === i ? s.slideTabOn : undefined} onClick={() => setI(n)}>
                <span className={s.stepNum}>{n + 1}</span>{st.label}
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div className={s.calloutStage} data-frame={frame} style={vars}>
        {steps.map((st, n) => (
          <div key={st.label} className={`${s.calloutHead} ${n === i ? s.calloutOn : ""}`} aria-hidden>
            <p className={s.calloutTitle}>{st.title}</p>
            {st.note && <p className={s.calloutNote}>{st.note}</p>}
          </div>
        ))}

        {wide ? <div className={s.viewport}><div className={s.viewportInner}>{shots}</div></div> : <div className={s.phone}>{shots}</div>}

        {steps.map((st, n) => st.callouts?.map((c, k) => (
          <div key={`${st.label}-${k}`} className={`${s.callout} ${n === i ? s.calloutOn : ""}`} style={{ "--y": c.y } as React.CSSProperties} aria-hidden>
            <i className={s.calloutDot} /><i className={s.calloutLine} /><span>{c.text}</span>
          </div>
        )))}

        {/* each half of the stage is a button: the left half goes back, the right half goes on */}
        <button type="button" className={`${s.calloutZone} ${s.calloutPrev}`} onClick={() => go(-1)} aria-label="Previous step"><span>←</span></button>
        <button type="button" className={`${s.calloutZone} ${s.calloutNext}`} onClick={() => go(1)} aria-label="Next step"><span>→</span></button>
      </div>

      {/* the same words as text under the stage: read by screen readers, and shown on narrow screens where the stage has no room for them */}
      <div className={s.calloutLegend} aria-live="polite">
        <p className={s.legendTitle}>{cur.title}</p>
        {cur.note && <p className={s.calloutLegendNote}>{cur.note}</p>}
        {cur.callouts && <ul>{cur.callouts.map((c) => <li key={c.text}>{c.text}</li>)}</ul>}
      </div>
      {caption && <figcaption className={s.caption}>{caption}</figcaption>}
    </figure>
  );
}
