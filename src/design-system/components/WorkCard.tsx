import s from "./WorkCard.module.css";

/** Home works grid card: a 563:363 frame in the project colour `bg` with the key screen (946:514) inset, then kicker, title, blurb. Figma: Work Card. */
export function WorkCard({ href, image, bg, kicker, title, blurb }: { href?: string; image?: string; bg?: string; kicker?: string; title: string; blurb?: string }) {
  return (
    <a className={s.work} href={href}>
      <span className={s.thumb} style={{ background: bg }}>{image && <img src={image} alt="" />}</span>
      {kicker && <p className={s.kicker}>{kicker}</p>}
      <h3 className={s.title}>{title}</h3>
      {blurb && <p className={s.blurb}>{blurb}</p>}
    </a>
  );
}
