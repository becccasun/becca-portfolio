import { Section, Prose, Figure, Gallery, Quote } from "@/components/case/blocks";
import type { CaseStudy, Rundown } from "./types";
import { withBase } from "@/lib/base";

// Unlisted: written for /grad. Every fact here comes from the two competition boards and from pages 51 to 64 of
// her notebook "Agree to Disagree". Still missing, and hers to supply: who did what on the team of three, the
// competition brief and result, the tools, the reasons behind the design, and the whole reflection.
const img = (f: string) => withBase(`/work/gentle-night/${f}`);

const sections = [
  { id: "overview", title: "Overview" },
  { id: "idea", title: "The idea" },
  { id: "looked", title: "References" },
  { id: "story", title: "The story" },
  { id: "objects", title: "The objects" },
  { id: "standing", title: "Where the boards stand" },
];

function Body() {
  return (
    <>
      <Section id="overview" title="A city that turns out to be one room inside a dying person's memory">
        <Prose>
          <p>
            &ldquo;Into that Gentle Night&rdquo; is an entry to Schr&ouml;dinger&apos;s Room, an architecture
            competition, made in 2025. The entry is two A3 boards of black and white renders, sketches and
            first-person text. Together they describe a single imagined space: a city seen by a person who lingers
            between life and death while their life plays back in front of them.
          </p>
          <p>
            We were a team of three: Max McCumber, Haylee Luft and me. I came up with the concept: a black and white
            film, with childhood and life memories as the source for the architecture inside the space. I also
            directed the look of the boards and edited the renders in Twinmotion, a rendering program. My teammates
            modelled the spaces in CAD, the software architects draw and model in.
          </p>
        </Prose>
        <Figure src={img("aerial.jpg")} alt="A black and white render of city blocks around a small circular plaza, seen from above, with a field of small arches beyond" wide />
        <Figure src={img("board-1.jpg")} alt="Competition board 1: the title, introduction, sketches and three renders" wide />
        <Figure src={img("board-2.jpg")} alt="Competition board 2: four renders and the narrator's closing text" wide />
      </Section>

      <Section id="idea" title="Sensory nostalgia as a response to modern uncertainty">
        <Prose>
          <p>
            Sensory nostalgia is what happens when a smell, a sound, a taste or a sight brings back a vivid and
            emotional memory. The boards start from a claim about our generation: that we obsess over the past to
            ground ourselves in a fragmented digital world, to find meaning, and to move on to a more optimistic
            future.
          </p>
          <p>
            In the project, the narrator sees a childhood home and a playground, and the scenes
            replay in their mind.
          </p>
        </Prose>
        <Quote>
          These scenes from when times were simpler now play on repeat in my mind like black and white silent films.
          My memories are clouded, yet I instinctively derive joy and peace from this sensory nostalgia.
        </Quote>
      </Section>

      <Section id="looked" title="The Truman Show, 1984 and a line from Dylan Thomas">
        <Prose>
          <p>
            The boards name two references. In The Truman Show and in George Orwell&apos;s 1984, a world that looks
            open is a closed set built around one person. Our space works the same way: the city looks vast, and the
            vastness is an illusion. The mind space is closer to a room that holds one person&apos;s life, and the
            narrator is held there by their own nostalgia.
          </p>
          <p>
            The title and the narrator&apos;s words borrow from Dylan Thomas&apos;s poem &ldquo;Do not go gentle into
            that good night&rdquo;.
          </p>
        </Prose>
      </Section>

      <Section id="story" title="The renders follow the narrator from an empty street to the edge of the city">
        <Prose>
          <p>
            Every image is black and white, like the silent films in the narrator&apos;s text. The first board shows
            the city from above, then drops to street level, where one blurred figure walks alone between the
            buildings. The narrator finds the emptiness a relief: no expectation to speak, and no gaze judging every
            move.
          </p>
        </Prose>
        <Gallery>
          <Figure src={img("street.jpg")} alt="A lone blurred figure walking down an empty street between tall buildings" />
          <Figure src={img("plaza.jpg")} alt="A circular plaza between buildings, with a field of lit arches in the distance" />
        </Gallery>
        <Prose>
          <p>
            On the second board the narrator stands in a wasteland and turns to the border of the city, where the
            ground stops at dark, endless voids. The text gives the darkness a meaning: the narrator can no longer
            recall much of their past. Then the narrator looks up at the stars and says farewell.
          </p>
        </Prose>
        <Gallery>
          <Figure src={img("aerial-2.jpg")} alt="The city from above, with sunlight falling across a field of small arches" />
          <Figure src={img("fog.jpg")} alt="Tall slabs and a curved wall in fog, with a single point of light" />
        </Gallery>
      </Section>

      <Section id="objects" title="Arches and small objects scatter the open ground">
        <Prose>
          <p>
            Between the blocks, the open ground is covered with arches and small sculptural objects. The first board
            carries a strip of hand sketches of these forms, drawn in white line on black. In the renders they become an arch tall enough to walk under and a
            curved wall around the plaza.
          </p>
        </Prose>
        <Figure src={img("sketches.jpg")} alt="White line sketches of arches, nets, folded planes and other small forms on a black ground" caption="Sketches, from the first board" wide />
        <Gallery>
          <Figure src={img("arch.jpg")} alt="A tall arch in the foreground, with slabs and smaller arches in haze behind" />
          <Figure src={img("arches.jpg")} alt="A cluster of arches of different sizes in front of a building facade" />
        </Gallery>
      </Section>

      <Section id="standing" title="Submitted to the competition, then printed in my notebook">
        <Prose>
          <p>
            The two boards were submitted to the Schr&ouml;dinger&apos;s Room competition. I later printed the project
            across fourteen pages of &ldquo;Agree to Disagree&rdquo;, the second volume of my design notebook, with
            each render given a full page.
          </p>
          <p>
            <strong>What I want to look into next.</strong> The concept was a black and white film, and the entry
            tells the story in still renders and text. How would the same space read as a moving film, or as a
            room a person can walk through?
          </p>
        </Prose>
      </Section>
    </>
  );
}

const rundown: Rundown = {
  beats: [
    {
      text: "“Into that Gentle Night” is a two-board entry to the Schrödinger's Room architecture competition, made by a team of three in 2025. The boards imagine a city seen by a person between life and death, as their life plays back.",
      visual: <Figure src={img("aerial.jpg")} alt="A black and white render of city blocks around a small circular plaza, seen from above" wide />,
    },
    {
      text: "The idea is sensory nostalgia: memories brought back by the senses. Black and white renders follow a first-person narrator from an empty street to dark voids at the border of the city, which looks vast and is closer to one room.",
      visual: <Figure src={img("board-2.jpg")} alt="Competition board 2: four renders and the narrator's closing text" wide />,
    },
  ],
};

export const gentleNight: CaseStudy = {
  meta: {
    slug: "gentle-night",
    title: "Into that Gentle Night",
    cover: img("aerial.jpg"),
    concept: "Sensory nostalgia as a response to modern uncertainty, drawn as a city that exists inside one person's memory.",
    role: ["Concept", "Creative Direction", "Render Editing"],
    duration: ["2025"],
    scope: ["Two A3 competition boards"],
    outcome: ["Submitted to Schrödinger's Room"],
    sections,
  },
  Body,
  rundown,
};
