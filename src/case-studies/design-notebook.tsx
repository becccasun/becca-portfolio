import { Section, Prose, Stats, Figure, Quote } from "@/components/case/blocks";
import ScaledEmbed from "@/components/case/ScaledEmbed";
import ScreenCallouts from "@/components/case/ScreenCallouts";
import type { CaseStudy, Rundown } from "./types";
import { withBase } from "@/lib/base";

// Unlisted: written for /grad. Facts come from the two notebooks themselves (contents, foreword, afterword, page
// counts), her library site and her /grad blurb. Still hers to supply: the third notebook her blurb mentions, how
// the books are printed and bound, why she started, and what she wants to look into next.
const img = (f: string) => withBase(`/work/design-notebook/${f}`);
const LIBRARY = "https://becccasun.github.io/the-library-project/";

const sections = [
  { id: "overview", title: "Overview" },
  { id: "question", title: "The question" },
  { id: "volume-1", title: "Volume 1" },
  { id: "volume-2", title: "Volume 2" },
  { id: "read", title: "Read the books" },
  { id: "reflection", title: "Reflection" },
];

function Body() {
  return (
    <>
      <Section id="overview" title="One printed book a year, to record what I made and what I learned">
        <Prose>
          <p>
            Every year I curate one printed publication that documents my work and what I learned across design
            disciplines. I write and lay out each book myself. The books are A5, a little larger than a
            paperback.
          </p>
          <p>
            Two volumes are shown here. &ldquo;Map the Mind&rdquo; covers fall 2024, my first semester of
            architecture courses at the University of Michigan. &ldquo;Agree to Disagree&rdquo; covers 2025, across
            architecture and user experience design.
          </p>
        </Prose>
        <Figure src={img("map-cover.png")} alt="The cover of Map the Mind beside an open spread of sketches and a written assignment" wide />
        <Figure src={img("agree-cover.png")} alt="The cover of Agree to Disagree beside an open spread" wide />
        <Stats
          items={[
            { value: "2", label: "Volumes shown here" },
            { value: "106", label: "Pages in Map the Mind" },
            { value: "98", label: "Pages in Agree to Disagree" },
          ]}
        />
      </Section>

      <Section id="question" title="Why does a souvenir lose meaning once the trip is over?">
        <Prose>
          <p>
            The foreword of the second volume starts from a habit. Since childhood I collected pins and stickers
            wherever I travelled, believing I was bringing home small pieces of each city. Then I noticed how quickly
            they lost their meaning once tucked away at home. A sticker from Sydney felt significant in the Opera
            House gift shop and forgettable a few months later.
          </p>
          <p>
            That question led me to believe that the meaning of a designed object is relational, shaped by
            context, experience and use. Each book holds the finished
            drawings and models next to the lecture notes, the assignments and the attempts that led to them.
          </p>
        </Prose>
        <Quote by="Foreword, Agree to Disagree">
          This book captures not only finished outcomes, but the questions, processes, and experiments that shaped
          them.
        </Quote>
      </Section>

      <Section id="volume-1" title="Map the Mind follows one course, week by week">
        <Prose>
          <p>
            The first volume is organised by the thirteen weeks of Arch 208, an introductory architecture course.
            Each week has a theme, such as Seeing, Orientation, Measuring, Projection or Scale, and up to three
            parts: my handwritten lecture notes, a weekly assignment and a seminar assignment. In the Seeing week,
            the assignment pairs a pencil drawing with a written description of the drawing. In the Scale week, I wrote about the two very
            different sizes the New Museum in New York seems to have from far away and from up close.
          </p>
        </Prose>
        <Figure src={img("map-seeing.jpg")} alt="A spread from the Seeing week: a written description beside a pencil drawing of mechanical parts" wide />
        <Figure src={img("map-scale.jpg")} alt="A spread from the Scale week: an essay on the New Museum beside two photographs" wide />
        <Prose>
          <p>
            The book closes with two more courses, Arch 253 and Arch 254. Those pages keep the early sketches and
            the foamcore prototype next to the final renders, so a reader can see how a form changed.
          </p>
        </Prose>
        <Figure src={img("map-sketches.jpg")} alt="A spread from Arch 253: ideating sketches and a foam prototype beside four renders of the final form" wide />
      </Section>

      <Section id="volume-2" title="Agree to Disagree is organised by project, across two disciplines">
        <Prose>
          <p>
            The second volume drops the weekly order and gives each course or project a chapter: four architecture
            courses, a competition entry and a think tank course in the Netherlands and Belgium that ends in an essay on
            social housing in Rotterdam. Several chapters are team projects, and each one names the people I worked
            with.
          </p>
          <p>
            The drawing chapter is freehand pencil and charcoal,
            done with no rulers and no erasers. The assembly chapter records the first time I worked in wood, steel
            and sandstone, with a step-by-step diagram of how the piece was fabricated.
          </p>
        </Prose>
        <Figure src={img("agree-drawing.jpg")} alt="A spread of two freehand charcoal drawings of paper bags" wide />
        <Figure src={img("agree-assembly.jpg")} alt="A spread on candle stack fabrication: a written summary beside a workflow diagram" wide />
      </Section>

      <Section id="read" title="Both volumes can be read page by page online">
        <Prose>
          <p>
            I built a small library site that holds both notebooks as books a reader can page through, alongside my
            other printed work.
          </p>
        </Prose>
        <ScreenCallouts
          frame="wide"
          ar={1440 / 900}
          subject="Library reader"
          steps={[
            { label: "Reader", src: img("reader.jpg"), title: "Map the Mind, open at the contents" },
            {
              label: "Tools",
              src: img("reader.jpg"),
              title: "Four tools, each on one key",
              zoom: { scale: 2.6, at: 0.1, x: 0.83 },
              callouts: [{ y: 0.062, text: "C for contents, S for search, T for a magnifier, F for full screen" }],
              boxes: [{ x: 0.688, y: 0.042, w: 0.29, h: 0.04 }],
            },
            {
              label: "Place",
              src: img("reader.jpg"),
              title: "The footer says where the reader is",
              zoom: { scale: 2.6, at: 0.9, x: 0.5 },
              callouts: [{ y: 0.967, text: "The section name, then the pages out of 106" }],
              boxes: [{ x: 0.408, y: 0.947, w: 0.184, h: 0.04 }],
            },
            {
              label: "Next book",
              src: img("reader.jpg"),
              title: "The next volume is one key away",
              zoom: { scale: 2.6, at: 0.9, x: 0.9 },
              callouts: [{ y: 0.955, text: "E opens Agree to Disagree" }],
              boxes: [{ x: 0.916, y: 0.928, w: 0.072, h: 0.054 }],
            },
          ]}
        />
        <ScaledEmbed src={`${LIBRARY}library/map-the-mind`} title="Map the Mind in the library" poster={img("map-cover.png")} />
      </Section>

      <Section id="reflection" title="What the second volume taught me">
        <Prose>
          <p>
            <strong>I learned to value disagreement.</strong> The second volume is named after the lesson I
            wrote in the afterword. Design is in constant dialogue with existing voices, precedents and positions,
            and given the same constraints two designers arrive at very different answers. Wherever a disagreement
            showed up during that year, I found a chance to question an assumption and reframe the problem.
          </p>
          <p>
            <strong>What I want to look into next.</strong> The printed book holds a year of work in one fixed order, and
            the library site lets a reader search and jump. What does a reader take from the paper version that the
            screen version loses, and what does the screen add?
          </p>
        </Prose>
        <Figure src={img("agree-afterword.jpg")} alt="The afterword of Agree to Disagree, signed" wide />
      </Section>
    </>
  );
}

const rundown: Rundown = {
  beats: [
    {
      text: "Every year I curate one printed book that documents my work and what I learned across design disciplines. Two volumes are shown: Map the Mind, from fall 2024, and Agree to Disagree, from 2025.",
      visual: <Figure src={img("map-cover.png")} alt="The cover of Map the Mind beside an open spread" wide />,
    },
    {
      text: "The first follows one architecture course week by week. The second is organised by project, across architecture and user experience design. Each keeps notes, sketches and early attempts next to the finished work.",
      visual: <Figure src={img("map-sketches.jpg")} alt="Ideating sketches and a foam prototype beside four renders of the final form" wide />,
    },
  ],
};

export const designNotebook: CaseStudy = {
  meta: {
    slug: "design-notebook",
    title: "Design Notebook",
    cover: img("map-cover.png"),
    coverBg: "rgb(149, 143, 132)",
    coverClear: true,
    coverPosition: "center 17%",
    concept: "One printed book a year that keeps the questions, processes and experiments next to the finished work.",
    role: ["Author", "Editor", "Designer"],
    duration: ["2024 to 2025", "One volume a year"],
    scope: ["Writing", "Editorial layout", "Drawing", "Print"],
    tools: ["InDesign"],
    link: { label: "Open the library", href: LIBRARY },
    sections,
  },
  Body,
  rundown,
};
