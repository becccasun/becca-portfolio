import { Section, Prose, Stats, Figure, Gallery } from "@/components/case/blocks";
import ScaledEmbed from "@/components/case/ScaledEmbed";
import ScreenCallouts from "@/components/case/ScreenCallouts";
import type { CaseStudy, Rundown } from "./types";
import { withBase } from "@/lib/base";

// Unlisted: the graduate school cut of the MHacks work, opened from /grad. It covers the website and the
// brand direction behind it; the full suite (games, print, merch, stage) is the listed case study in mhacks.tsx.
// Facts come from mhacks.tsx, the live site, her answers on 2026-12-02 and her Figma file (earlier rounds).
const brand = (f: string) => withBase(`/work/mhacks/${f}`);
const img = (f: string) => withBase(`/work/mhacks-website/${f}`);

const sections = [
  { id: "overview", title: "Overview" },
  { id: "question", title: "The question" },
  { id: "looked", title: "What I looked at" },
  { id: "rounds", title: "Rounds" },
  { id: "hero", title: "The lens" },
  { id: "page", title: "The page" },
  { id: "build", title: "Building" },
  { id: "standing", title: "Where the site stands" },
  { id: "reflection", title: "Reflection" },
];

function Body() {
  return (
    <>
      <Section id="overview" title="The front door of Michigan's hackathon, designed, drawn and built by one person">
        <Prose>
          <p>
            MHacks is the University of Michigan&apos;s hackathon, a weekend where students build software and
            hardware projects in teams. The 2026 edition ran on October 3 and 4 in Ann Arbor. The website, mhacks.org,
            is where students first meet the event: the page explains what MHacks is, shows who sponsors the weekend,
            lists the dates and takes applications.
          </p>
          <p>
            I was the design chair on a team of four designers and directed the brand for the year. The website was my
            own piece of that work. I designed the page, drew every illustration on the page and built the entire front end
            myself, then handed the code to engineers, who connected the backend and databases.
          </p>
        </Prose>
        <ScaledEmbed src="https://www.mhacks.org/" title="mhacks.org" poster={brand("site-hero.jpg")} />
        <Stats
          items={[
            { value: "1", label: "Designer, illustrator and front-end builder" },
            { value: "~2,000", label: "Applications to the event" },
            { value: "~600", label: "Hackers on site" },
          ]}
        />
      </Section>

      <Section id="question" title="How do you build a brand identity that is uniquely Michigan's?">
        <Prose>
          <p>
            Every university hackathon has a website, and many of them could belong to any campus. The question I
            worked from was how to build an identity that could only be Michigan&apos;s.
          </p>
          <p>
            Michigan is known for untouched natural scenery, so my answer was to make nature the main design
            asset: flora and fauna native to the state, and photos taken on the University of Michigan campus. The
            apple blossom, Michigan&apos;s state flower, became the anchor of the brand.
          </p>
        </Prose>
        <Figure src={brand("banner.jpg")} alt="The MHacks 2026 banner: the wordmark over blurred pink and blue blossoms" wide />
      </Section>

      <Section id="looked" title="I studied other hackathon sites, and designers who mix nature with ASCII">
        <Prose>
          <p>
            Before designing, I looked at the websites of other student hackathons: Hack Western, HackMIT and LA
            Hacks. I also collected graphic design work that pairs nature with ASCII, the style of drawing pictures
            out of typed characters, from Pinterest and Cosmos.
          </p>
          <p>
            That second set of references gave the brand a second half. Plants carry the Michigan side, and ASCII
            and pixel textures carry the technology side, so every flower on the site looks as if a machine rendered
            the image.
          </p>
        </Prose>
      </Section>

      <Section id="rounds" title="I set aside the more abstract rounds because the site has to inform first">
        <Prose>
          <p>
            The first wireframes tried very different looks for the same idea: a pastel desktop window, pixel
            snowflakes, studio flowers on black with the tagline &ldquo;Innovation in Bloom&rdquo;, and outlined
            pixel type over a blurred bloom.
          </p>
        </Prose>
        <Figure src={img("early.jpg")} alt="Four early wireframes of the MHacks website, each in a different visual style" caption="Early wireframes, set aside" wide />
        <Prose>
          <p>
            Version 1 settled the hero: a blurred photo under an ASCII texture, with the event name in a tall italic
            serif. The sections below were plain white panels with small pixel flowers on the timeline.
          </p>
          <p>
            Version 2 brought drawing into the page. The timeline became a stem of lily of the valley, pixel-outlined
            flowers framed the introduction, and I tried a second hero built from a pixelated apple blossom on black.
            The shipped site keeps the photo hero from version 1 and the drawn flowers from version 2.
          </p>
          <p>
            I chose the final direction because the visual language was clearer and more succinct. The other designs
            were more abstract and heavier on graphic design. That can work well for marketing material, but was too
            overwhelming for a site whose main job is to inform and to be accessible.
          </p>
        </Prose>
        <Gallery>
          <Figure src={img("version-1.jpg")} alt="Version 1 of the website: a blurred photo hero over plain white sections" caption="Version 1, partly kept" />
          <Figure src={img("version-2.jpg")} alt="Version 2 of the website: a pixelated apple blossom hero over sections framed by drawn flowers" caption="Version 2, partly kept" />
        </Gallery>
      </Section>

      <Section id="hero" title="The hero hides the garden behind an ASCII lens">
        <Prose>
          <p>
            The hero is made from pictures taken on campus, heavily edited, blurred and zoomed in, with the event
            name set over the top. Moving the cursor drags a
            small lens across the photo, and inside the lens the scene turns into a grid of ASCII dots, like looking
            at nature through a machine. The visitor makes the theme happen with their own hand, which is why the hero
            carries almost no text: the name, the dates and the city.
          </p>
          <p>
            The lens changed shape across the hero studies. One study used a single round lens that showed the photo
            in focus, another used labelled rectangles joined by thin lines, and another dropped the lens for a
            centred name and two buttons.
          </p>
        </Prose>
        <Figure src={img("hero-rounds.jpg")} alt="Four studies of the website hero, with different lens shapes and title positions" caption="Hero studies from version 1" wide />
      </Section>

      <Section id="page" title="Wildflowers mark every change of section">
        <Prose>
          <p>
            Below the hero, the sections stack and slide over each other as the visitor scrolls: about, sponsors,
            timeline, applying, questions. A garland of flowers hangs across each seam, with a small label that
            names the species, so a visitor passes lily of the valley, black-eyed Susan, dwarf lake iris and Michigan
            lily on the way down the page. I drew every garland and label myself.
          </p>
          <p>
            Sponsors sit on the page as stickers on a dark green wall, which keeps a row of very different logos
            inside the same handmade world as the flowers.
          </p>
        </Prose>
        <ScreenCallouts
          frame="wide"
          ar={1440 / 900}
          subject="MHacks website"
          steps={[
            {
              label: "Garland",
              src: img("timeline.jpg"),
              title: "A garland hangs across each seam",
              zoom: { scale: 1.15, at: 0.36, x: 0.5 },
              callouts: [{ y: 0.3, text: "Lily of the valley, above the timeline" }],
              boxes: [{ x: 0.11, y: 0.08, w: 0.79, h: 0.42 }],
            },
            {
              label: "Species label",
              src: img("timeline.jpg"),
              title: "A small label names the species",
              zoom: { scale: 3, at: 0.2, x: 0.66 },
              callouts: [{ y: 0.146, text: "I drew every garland and label myself" }],
              boxes: [{ x: 0.596, y: 0.1, w: 0.132, h: 0.092 }],
            },
            {
              label: "Sponsors",
              src: img("sponsors.jpg"),
              title: "Sponsors sit on the page as stickers",
              zoom: { scale: 1.6, at: 0.42, x: 0.5 },
              callouts: [{ y: 0.355, text: "Very different logos stay inside the same handmade world as the flowers" }],
              boxes: [{ x: 0.368, y: 0.31, w: 0.13, h: 0.09 }],
            },
            {
              label: "Footer",
              src: img("garland.jpg"),
              title: "Michigan lily, above the footer",
            },
          ]}
        />
      </Section>

      <Section id="build" title="Designing in code kept the handoff short">
        <Prose>
          <p>
            I built the website on my own as a Next.js site. Because the design and the front end were the same
            piece of work, the lens, the stacking sections and the garlands never had to be described to someone
            else before they existed.
          </p>
          <p>
            Engineers then connected the backend and databases. They left my front end almost exactly as designed,
            so the page students used was the page I made.
          </p>
        </Prose>
        <Figure src={img("faq.jpg")} alt="The questions section, under a garland of black-eyed Susan" wide />
      </Section>

      <Section id="standing" title="The site carried the event from applications to the weekend">
        <Prose>
          <p>
            The site is live at mhacks.org. About 2,000 people applied to MHacks 2026, 800 were accepted and RSVPed,
            and about 600 hackers came on the weekend. These are event numbers, and they are not a measure of the
            website by itself.
          </p>
        </Prose>
      </Section>

      <Section id="reflection" title="What building the site taught me, and what I would redo">
        <Prose>
          <p>
            <strong>A roomy theme kept me exploring.</strong> I enjoyed settling on a theme that
            made room for different visual explorations. Photos, ASCII textures, pixel type and hand drawing all
            appeared across the rounds, and each one still read as Michigan nature seen through technology.
          </p>
          <p>
            <strong>Designing in code shortens the handoff.</strong> Because I built the website myself, engineers
            only had to connect the backend. What hackers used was what I designed.
          </p>
          <p>
            <strong>I would build a steadier foundation first.</strong> I wish I had built a more consistent and
            grounded design system under the site. A new team designs MHacks every year, and a shared base of fonts
            and skeuomorphic buttons, meaning buttons drawn to look like physical objects, could carry from one year
            to the next and be tweaked to fit that year&apos;s theme while keeping a similar visual language.
          </p>
          <p>
            <strong>What I want to look into next.</strong> A new team starts the MHacks brand over every year. How much of a visual
            system can pass from one year&apos;s team to the next and still leave the new team free to choose a theme
            of their own?
          </p>
        </Prose>
      </Section>
    </>
  );
}

const rundown: Rundown = {
  beats: [
    {
      text: "MHacks is the University of Michigan's hackathon. As design chair, I asked how a brand could be uniquely Michigan's, and answered with the state's native flowers rendered through ASCII and pixel art. I designed, drew and built mhacks.org myself.",
      visual: <Figure src={brand("site-hero.jpg")} alt="The mhacks.org hero: a blurred garden with an ASCII lens over part of the photo" wide />,
    },
    {
      text: "In the hero, the cursor drags a lens that turns blurred campus photos into ASCII dots. Down the page, sections stack over each other, and a labelled garland of Michigan wildflowers marks each seam.",
      visual: <Figure src={img("timeline.jpg")} alt="The timeline section under a garland of lily of the valley" wide />,
    },
    {
      text: "Engineers connected the backend and left my front end almost exactly as designed. About 2,000 people applied to the event and about 600 hackers attended.",
      visual: (
        <Stats
          items={[
            { value: "1", label: "Designer, illustrator and front-end builder" },
            { value: "~2,000", label: "Applications to the event" },
            { value: "~600", label: "Hackers on site" },
          ]}
        />
      ),
    },
  ],
};

export const mhacksWebsite: CaseStudy = {
  meta: {
    slug: "mhacks-website",
    title: "MHacks Website",
    cover: brand("site-hero.jpg"),
    concept: "Build a hackathon identity that could only be Michigan's, from the state's native flora and fauna and photos taken on campus.",
    role: ["Design Chair"],
    duration: ["MHacks 2026", "October 3 and 4"],
    scope: ["Brand direction", "Web design", "Illustration", "Front-end build"],
    tools: ["Figma", "Next.js", "Claude Code"],
    link: { label: "Visit mhacks.org", href: "https://www.mhacks.org/" },
    sections,
  },
  Body,
  rundown,
};
