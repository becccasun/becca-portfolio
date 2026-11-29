import type { Rundown as RundownData } from "@/case-studies/types";
import s from "./case.module.css";

// The TL;DR view of a case study: a few short paragraphs, each followed by its visual.
export default function Rundown({ rundown }: { rundown: RundownData }) {
  return (
    <div className={s.rundown}>
      {rundown.lead}
      {rundown.beats.map((b, i) => (
        <section key={i} className={s.beat}>
          <p className={s.beatText}>{b.text}</p>
          {b.visual}
        </section>
      ))}
      {rundown.credit && <p className={s.credit}>{rundown.credit}</p>}
    </div>
  );
}
