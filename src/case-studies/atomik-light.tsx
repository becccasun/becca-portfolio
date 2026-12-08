import { Section, Prose, Stats, Figure, Gallery } from "@/components/case/blocks";
import type { CaseStudy, Rundown } from "./types";
import { withBase } from "@/lib/base";

// Unlisted: written for /grad. Facts come from her two published posts (June 23 and August 17, 2026), the July and
// August letters she mailed, and her own draft notes. Still hers to supply: what the NFC tap opens, issues after
// August, where the non-profit plan stands today, and what she wants to look into next.
const img = (f: string) => withBase(`/work/atomik-light/${f}`);

const sections = [
  { id: "overview", title: "Overview" },
  { id: "aim", title: "The aim" },
  { id: "looked", title: "Where the idea came from" },
  { id: "envelope", title: "The envelope" },
  { id: "chip", title: "The chip" },
  { id: "selling", title: "Selling" },
  { id: "standing", title: "Where the club stands" },
  { id: "reflection", title: "Reflection" },
];

function Body() {
  return (
    <>
      <Section id="overview" title="A monthly envelope built around one oil painting">
        <Prose>
          <p>
            Atomik Light is a snail mail club: people subscribe, and once a month an envelope arrives in their
            mailbox. Two issues went out. I started the club in July 2026, and I paint, write and design every issue myself. Each month I paint an original in
            oil on canvas, print the painting as a postcard, and write a letter to go with the card.
          </p>
          <p>
            Each issue has a theme that pairs a virtue with a natural environment. July was interstellar space and
            curiosity. August was the pond ecosystem and resilience.
          </p>
        </Prose>
        <Figure src={img("studio.jpg")} alt="Two small oil paintings on an easel, of a lily pond and of Earth among stars, beside a palette and three tubes of oil paint" wide />
        <Stats
          items={[
            { value: "< 20 days", label: "From the first idea to launch" },
            { value: "2", label: "Original oil paintings made in that time" },
            { value: "15+", label: "Subscribers by the end of July 2026" },
          ]}
        />
      </Section>

      <Section id="aim" title="I wanted an analog counterweight to days spent designing on a screen">
        <Prose>
          <p>
            I love product design, and the hours of staring at a screen had started to take a toll. In the first
            letter I wrote that I wanted a balance where, with all my ambitions and responsibilities, I could still
            find a moment of comfort in something analog and physical. For me that is painting the natural world: the
            stars, the ocean, the gardens.
          </p>
          <p>
            I also wanted the outlet to spark joy for other people, starting with whoever opened the envelope.
          </p>
        </Prose>
      </Section>

      <Section id="looked" title="The club comes from oil painting at twelve and a hundred postcards in high school">
        <Prose>
          <p>
            I picked up oil painting when I was around twelve. After my family moved to Canada, I copied famous
            paintings in oil, which mirrored how I was copying the people around me in order to fit in as a first
            generation immigrant. Painting felt like a constant while I adapted to a new place.
          </p>
          <p>
            In grade 9 I found Postcrossing, a website where strangers around the world mail each other postcards. By
            the end of high school I had sent and received about 100. Some people drew their cards by hand, and each
            one was a surprise in the mailbox from a life I would never have heard about otherwise. I knew then that
            one day I would design my own postcards.
          </p>
          <p>
            I came across snail mail clubs in the early summer of 2026, during a month of study abroad in Spain.
          </p>
        </Prose>
      </Section>

      <Section id="envelope" title="Each envelope holds a letter, a postcard print and a sticker">
        <Prose>
          <p>
            The letter is one page. The top half explains the project and what changed that month. The bottom half
            takes the theme apart: why the subject matters to me, a few facts, three pieces of media to look up, and a
            prompt for the reader to write about. The postcard doubles as an art print, and the first issue carried
            two, one to keep and one to send.
          </p>
        </Prose>
        <Gallery>
          <Figure src={img("july-space.jpg")} alt="July painting: Earth, a comet, ringed planets and stars on deep blue" />
          <Figure src={img("august-pond-1.jpg")} alt="August painting: lily pads seen across a pond" />
        </Gallery>
        <Figure src={img("august-letter.jpg")} alt="The August 2026 letter: about this project, then pond ecosystem and resilience" wide />
        <Prose>
          <p>
            For August I painted two views of the same pond. The letter ties the subject to resilience: a pond relies
            on a high diversity of life to recover from disturbances, and does a lot of work for the land around the
            water in silence.
          </p>
        </Prose>
        <Gallery>
          <Figure src={img("august-pond-2.jpg")} alt="August painting: a second, wider view of the lily pond" />
          <Figure src={img("lily-pads.jpg")} alt="Lily pads painted from above, in oil on canvas" />
        </Gallery>
      </Section>

      <Section id="chip" title="In August, I added a chip that a phone can tap">
        <Prose>
          <p>
            Every month I try to improve at least one part of the experience. In August that part was an NFC chip,
            the same short-range chip that sits inside a contactless bank card. I attached one to the sticker that
            seals the vellum wrap, so a reader can tap the sticker with a phone and open a digital surprise.
          </p>
          <p>
            The letter explains how to tap: with the top of the phone
            on an iPhone, and with the centre on an Android phone.
          </p>
        </Prose>
        <Figure src={img("envelope-august.jpg")} alt="The August sticker: lily pads and a water lily, labelled Atomik Light 02" wide />
      </Section>

      <Section id="selling" title="After one month, I stopped marketing the club online">
        <Prose>
          <p>
            For the first issue I made short videos to draw attention to the project. They worked, and many of the first
            subscribers were strangers from the internet. Then I caught myself studying how to hook a viewer in the
            first seconds of a video, how to stand out from other mail clubs, and how to sell a romantic picture of
            analog life. My focus had moved to how to sell the product.
          </p>
          <p>
            My day job already asks me to design for profit, and I wanted Atomik Light to go another way. In August I
            wrote that I would stop marketing through short videos and rely on talking to people face to face and on
            word of mouth. I also announced that I was preparing to turn the club into a non-profit that donates
            profit to fine arts and arts education in North America. The contents of the envelope stay the same.
          </p>
        </Prose>
      </Section>

      <Section id="standing" title="Two issues mailed, then a pause">
        <Prose>
          <p>
            The July and August 2026 issues were painted, printed and mailed. The subscriber count above is from the
            end of July and is the only number I have published. The club paused in August. I still paint a postcard every
            month.
            The non-profit plan was announced in August 2026 as something I was preparing, and was not yet set up
            when I wrote about the plan.
          </p>
        </Prose>
      </Section>

      <Section id="reflection" title="What two months of mail taught me">
        <Prose>
          <p>
            <strong>Painting and product design can share a week.</strong> Going back to oil painting grounded me
            quickly during a busy summer of work. I had felt that my identity as an artist had been washed away, and the club showed me that
            nothing stops me from doing both.
          </p>
          <p>
            <strong>Marketing the club online changed what I was thinking about.</strong> One month of chasing attention
            was enough to pull my thinking away from the paintings and the people receiving them.
          </p>
          <p>
            <strong>What I want to look into next.</strong> The NFC sticker tied a painted postcard to something on a phone.
            What can a physical object carry that a screen cannot, and how much can I add digitally before the
            envelope stops feeling analog?
          </p>
        </Prose>
      </Section>
    </>
  );
}

const rundown: Rundown = {
  beats: [
    {
      text: "Atomik Light is a monthly mail club I started in July 2026 as an analog counterweight to designing on a screen. Each envelope holds a postcard print of an oil painting I made that month, a letter and a sticker.",
      visual: <Figure src={img("studio.jpg")} alt="Two small oil paintings on an easel beside a palette and three tubes of oil paint" wide />,
    },
    {
      text: "Each issue pairs a virtue with a natural environment. In August I attached an NFC chip to the sticker, so a phone tap opens a digital surprise.",
      visual: <Figure src={img("august-letter.jpg")} alt="The August 2026 letter" wide />,
    },
    {
      text: "After one month I stopped marketing online, and announced plans to turn the club into a non-profit for arts education. Two issues were mailed before the club paused in August, and I still paint a postcard every month.",
      visual: (
        <Stats
          items={[
            { value: "< 20 days", label: "From the first idea to launch" },
            { value: "2", label: "Original oil paintings made in that time" },
            { value: "15+", label: "Subscribers by the end of July 2026" },
          ]}
        />
      ),
    },
  ],
};

export const atomikLight: CaseStudy = {
  meta: {
    slug: "atomik-light",
    title: "Atomik Light",
    cover: img("studio.jpg"),
    concept: "Offer a busy person an analog moment of inspiration: an oil painting, a letter and a prompt, sent by mail once a month.",
    role: ["Painter", "Writer", "Designer"],
    duration: ["July to August 2026", "Two monthly issues"],
    scope: ["Oil painting", "Letter writing", "Print", "Packaging"],
    tools: ["Oil on canvas", "Vinyl stickers", "NFC chips"],
    sections,
  },
  Body,
  rundown,
};
