import { Section, Prose, Figure, Stats, Table, Quote } from "@/components/case/blocks";
import type { CaseStudy, Rundown } from "./types";
import { withBase } from "@/lib/base";

// Unlisted: shared by direct link only. Facts come from her answers (December 2026), the coded prototype in
// ~/meowbot-prototype and the class Figma file. Still hers to supply: how long the project ran and what the two
// usability sessions found. Screens are shot from the prototype; reshoot them if the app changes.
const img = (f: string) => withBase(`/work/meowbot/${f}`);
const PROTOTYPE = "https://becccasun.github.io/meowbot-prototype/";

const sections = [
  { id: "overview", title: "Overview" },
  { id: "question", title: "The question" },
  { id: "decisions", title: "Six decisions" },
  { id: "scene", title: "The scene" },
  { id: "patterns", title: "Patterns" },
  { id: "smaller", title: "Smaller calls" },
  { id: "standing", title: "Where Meowbot stands" },
  { id: "reflection", title: "Reflection" },
];

const stats = [
  { value: "11", label: "Screens, each in light and dark" },
  { value: "5", label: "Scenes an owner can pick from" },
  { value: "2", label: "Usability sessions, with friends" },
];

const flow = (
  <Figure
    src={img("flow.jpg")}
    alt="Four Meowbot screens: home with a yellow paw button, listening, a list of five scenes, and a clue that reads Snack time, maybe?"
    wide
  />
);

const patterns = (
  <Figure
    src={img("patterns.jpg")}
    alt="Three Meowbot screens: a history of saved meows under five category tiles, one saved meow with a waveform and a play button, and Mochi's care notes"
    wide
  />
);

function Body() {
  return (
    <>
      <Section id="overview" title="A cat translator that offers a clue and keeps every meow">
        <Prose>
          <p>
            Meowbot is a mobile app for cat owners. The owner holds a paw button while the cat meows, tells the app
            where the cat is, and gets a clue about what the cat may want: company, food, play, a trip outside or
            sleep. Every meow is saved, so the next one has something to be compared against.
          </p>
          <p>
            Cats meow at people for many reasons, and two meows that sound alike can mean different things. An owner
            who guesses wrong ends up with a cat that keeps asking.
          </p>
          <p>
            Meowbot was the final project for SI 407 at the University of Michigan, made by a team of two. Jun Tan
            came up with the cat translator idea and prototyped most of the interactive components. I turned the
            design into a working prototype, polished the UI and UX, added animation and sound, cut the screens and
            steps that were wordy, and put together the presentation deck.
          </p>
        </Prose>
        {flow}
        <Stats items={stats} />
      </Section>

      <Section id="question" title="Owners guess, and a guess is forgotten by the next meow">
        <Prose>
          <p>
            Before any prototyping, we asked other cat owners informally whether an idea like this interested them
            and whether they had trouble reading what their cats&apos; meows meant. These were conversations with no
            counts kept, so there are no numbers from them here.
          </p>
        </Prose>
        <Quote>How can one meow become something an owner can use the next time the cat makes that sound?</Quote>
      </Section>

      <Section id="decisions" title="Six decisions shaped the app, and two took most of the work">
        <Table
          head={["Decision", "Reason"]}
          rows={[
            ["Ask for the scene along with the meow", "The same sound means different things in different places."],
            ["Save each meow as a pattern, sorted by what the cat wanted", "A clue is only useful if the owner can find the clue again."],
            ["Show what goes into a clue", "A translation with no reasoning is hard to trust."],
            ["Ask whether the clue was accurate", "The owner is the only one who sees what the cat did next."],
            ["Record with one press", "A meow is over in seconds."],
            ["Cut wordy screens and steps", "The first version asked one question per page."],
          ]}
        />
        <Prose>
          <p>The first two took most of the work, so they get the most room below.</p>
        </Prose>
      </Section>

      <Section id="scene" title="A meow needs the scene around the cat">
        <Prose>
          <p>
            A recording alone gives the app very little to go on. A meow by the food bowl and a meow at the door can
            sound the same to a person and ask for different things. So after every recording the app asks one more
            question: what is the cat doing, and where?
          </p>
          <p>
            The owner picks from five scenes: near me, by the bowl, ready to play, at the door and settling down.
            The scene travels with the meow from then on. The clue is phrased as a guess (&ldquo;Snack time,
            maybe?&rdquo;) with one thing to try, so the owner can check the clue against the cat in front of them.
          </p>
        </Prose>
        <Figure
          src={img("scene.jpg")}
          alt="Three screens: What's the scene? with five choices, Thinking cat thoughts with five short lines, and the clue Snack time, maybe? with a five-star rating"
          wide
        />
      </Section>

      <Section id="patterns" title="Every saved meow becomes a pattern to check the next one against">
        <Prose>
          <p>
            This decision took the most work. A single translation is thrown away the moment the screen closes. We
            wanted each meow to turn into a reference the owner could go back to when a similar meow comes up,
            which raised a second problem: how to sort and organise a pile of saved sounds.
          </p>
          <p>
            History sorts meows by what the cat wanted. Five tiles (company, food, play, outside and sleep) filter
            the list with one tap, and a Keepers tab holds the meows the owner chose to keep. Each row plays the
            recording in place, so a new meow can be compared by ear with an old one. Care notes then add the saved
            meows up into a personality, a breakdown of what the cat asks for and a few habits.
          </p>
        </Prose>
        {patterns}
      </Section>

      <Section id="smaller" title="The smaller calls were about saying less and showing more">
        <Prose>
          <p>
            While the app works on a meow, five short lines appear one by one: the length of the meow, how the meow
            sounded, the scene, earlier meows of that kind and the closest match. After trying the tip, the owner
            can rate the clue out of five stars under the question &ldquo;Did this translation seem
            accurate?&rdquo;
          </p>
          <p>
            Recording is one press: hold the paw, let go when the meow ends, slide away to cancel. I also cut what
            read as wordy. The first version asked for the cat&apos;s name, age and personality on separate pages
            and then showed a review page. The final version asks all three on one page. I added sound effects on
            taps and saves, and tapping the cat&apos;s photo throws confetti.
          </p>
        </Prose>
        <Figure
          src={img("small.jpg")}
          alt="Two screens: Boop, saved, with a smiling cat, and the My cat page for Mochi with a photo and an About Mochi button"
          wide
        />
      </Section>

      <Section id="standing" title="A class prototype, tested with two friends">
        <Prose>
          <p>
            Meowbot is a prototype for a class and not a shipped product. The prototype does not analyse audio. The
            clue comes from the scene the owner picks, the lines on the thinking screen are scripted, and the meows
            in the sample history are stock recordings.
          </p>
          <p>
            I ran quick usability tests with two friends who had not seen the app, to check whether the flow made
            sense to someone coming in cold. Two sessions is enough to catch confusion and far too few to count
            anything. The star ratings are saved with each meow and do not change later clues yet.
          </p>
        </Prose>
        <Figure
          src={img("dark.jpg")}
          alt="Home, the clue and the history in dark mode"
          wide
        />
      </Section>

      <Section id="reflection" title="What I would do differently">
        <Prose>
          <p>
            <strong>I would show owners how a translation is made.</strong> If there were a scientific or
            linguistic basis, the app should teach that basis. If the translation came from pattern-finding on raw
            data, the app should show the system&apos;s status and what went into each result. Owners need that
            much transparency to trust the output.
          </p>
          <p>
            <strong>I would tailor the app to one particular cat.</strong> A translation should lead straight into
            a follow-up. If the cat is hungry, the app could keep a record of feeding habits. If the cat wants to
            settle down, the app could track sleep.
          </p>
          <p>
            <strong>I would define the impact as cats being better cared for.</strong> Right now the app stops at
            helping owners understand what their cats intend. I would widen the scope so that understanding a meow
            leads to the cat&apos;s needs being met, and to healthier habits for the cat.
          </p>
        </Prose>
      </Section>
    </>
  );
}

const rundown: Rundown = {
  beats: [
    {
      text: "Meowbot is a mobile app for cat owners. The owner holds a paw button while the cat meows, tells the app where the cat is, and gets a clue about what the cat may want.",
      visual: flow,
    },
    {
      text: "We were a team of two. Jun Tan came up with the idea and prototyped most of the interactive components. I built the working prototype and polished the flow. Every meow is saved and sorted by what the cat wanted, so the next one has something to be compared against.",
      visual: patterns,
    },
    {
      text: "Meowbot is a class prototype and does not analyse audio. I tested the flow with two friends.",
      visual: <Stats items={stats} />,
    },
  ],
};

export const meowbot: CaseStudy = {
  meta: {
    slug: "meowbot-k4q9",
    title: "Meowbot",
    cover: img("cover.jpg"),
    coverBg: "#f4d68c",
    coverClear: true,
    concept:
      "Help cat owners read what a meow is asking for, by pairing the sound with where the cat is and keeping every meow to compare against the next one.",
    role: ["Product Designer", "Team of two"],
    duration: ["Fall 2026", "SI 407, University of Michigan"],
    scope: ["Interactive prototype", "UI and UX polish", "Motion and sound", "Presentation deck"],
    tools: ["Figma", "Figma Slides", "React", "Claude Code"],
    link: { label: "Open the prototype", href: PROTOTYPE },
    sections,
  },
  Body,
  rundown,
};
