import type { Metadata } from "next";
import Header from "@/components/Header";
import s from "./about.module.css";
import { withBase } from "@/lib/base";

export const metadata: Metadata = { title: "About Rebecca Sun" };

const photos = [
  { src: "/about/photo-rebecca.jpg", alt: "Rebecca holding a gingerbread toy beside a red mailbox" },
  { src: "/about/photo-lake.jpg", alt: "Three people on a dune above Lake Michigan" },
  { src: "/about/photo-love.jpg", alt: "Robert Indiana's LOVE painting in a gallery" },
];

const groups = [
  { src: "/about/card-atlas.png", hover: "/about/card-atlas-hover.png", alt: "Atlas Digital Technology Consulting Group, Project Manager and Product Designer" },
  { src: "/about/card-mhacks.png", hover: "/about/card-mhacks-hover.png", alt: "MHacks, the University of Michigan hackathon, Design Chair" },
  { src: "/about/card-shift.png", hover: "/about/card-shift-hover.png", alt: "SHIFT Creator Space, Creator" },
  { src: "/about/card-asquared.png", hover: "/about/card-asquared-hover.png", alt: "A/Squared Magazine, President and previous Vice President of Design" },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className={s.page}>
        <h1 className={s.heading}>About Me</h1>

        <div className={s.photos}>
          {photos.map((p) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={p.src} src={withBase(p.src)} alt={p.alt} />
          ))}
        </div>

        <div className={s.copy}>
          <p>
            👋 I&apos;m a multidisciplinary design student at the University of Michigan, majoring in User Experience
            Design and double minoring in Architecture and Human-Centered Artificial Intelligence.
          </p>
          <p>
            Understanding how people respond to the experiences around them keeps me on my toes as a creative, and
            chasing that question has put me in a lot of seats on product teams, including designer, PM, and
            end-to-end developer. From YC startups to self-initiated passion projects, my endeavors push me to learn
            how products and features come together from the first idea to the shipped version, and how to keep
            stakeholders in sync along the way.
          </p>
          <p>
            In a past life, I was an aspiring architect. Moving between design methodologies has shaped how I think and
            make, and taught me to treat reflection as part of the process. My ideas form through rapid iteration,
            each built on the last, and always centered on the people I&apos;m designing for.
          </p>
          <p>
            On campus, I lead design for{" "}
            <a href="https://www.mhacks.org/" target="_blank" rel="noreferrer">MHacks</a>, the biggest hackathon in
            the Midwest. I used to direct{" "}
            <a href="https://www.asquaredmag.org/" target="_blank" rel="noreferrer">A/Squared Magazine</a>, a
            community of 60 student creators who come together to curate original arts, culture, and fashion print
            magazines. Lastly, I designed for premier tech and builder communities at Michigan, including{" "}
            <a href="https://www.atlasdigital.org/" target="_blank" rel="noreferrer">Atlas Digital</a> and{" "}
            <a href="https://shiftcreator.space/" target="_blank" rel="noreferrer">SHIFT Creator Space</a>.
          </p>
          <p className={s.ps}>
            P.S. If creative side-quests (building taste, learning tools) sound like an ideal way to spend a 5-9 to
            you, let&apos;s talk!
          </p>
        </div>

        <div className={s.groups}>
          {groups.map((g) => (
            <div key={g.src} className={s.card}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={withBase(g.src)} alt={g.alt} loading="lazy" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={s.cardHover} src={withBase(g.hover)} alt="" aria-hidden loading="lazy" />
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
