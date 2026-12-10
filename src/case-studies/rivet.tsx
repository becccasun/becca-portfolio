import { Section, Prose, Stats, Figure, Gallery, Video } from "@/components/case/blocks";
import ScreenCallouts from "@/components/case/ScreenCallouts";
import type { CaseStudy, Rundown } from "./types";
import { withBase } from "@/lib/base";

// Facts come from the team repository (github.com/RohanGottipati/Rivet: her commits, docs/project.md, docs/context.md),
// the live site at userivet.site, her note on the play page, and her own answers (December 2026) for the field size
// and the reflection. Still hers to supply: the reasons behind each decision and how she wants teammates credited.
const img = (f: string) => withBase(`/work/rivet/${f}`);
const SITE = "https://www.userivet.site/";
const VIEW = 1440 / 900;

const sections = [
  { id: "overview", title: "Overview" },
  { id: "workspace", title: "The workspace" },
  { id: "flow", title: "The flow" },
  { id: "language", title: "Plain words" },
  { id: "model", title: "The model" },
  { id: "landing", title: "Landing page" },
  { id: "standing", title: "Where Rivet stands" },
  { id: "reflection", title: "Reflection" },
];

const stats = [
  { value: "1st", label: "Place Overall @ SOON" },
  { value: "2 days", label: "October 24 to 25, 2026" },
  { value: "4", label: "People on the team" },
];

const workspaceDeck = (
  <ScreenCallouts
    frame="wide"
    ar={VIEW}
    subject="Rivet workspace"
    steps={[
      { label: "Workspace", src: img("ws.jpg"), title: "One screen from prompt to parts", note: "The saved example: an indoor rover that avoids obstacles." },
      {
        label: "Guide",
        src: img("ws.jpg"),
        title: "Two steps, in order",
        zoom: { scale: 2.4, at: 0.16, x: 0.2 },
        callouts: [{ y: 0.165, text: "Build stays locked until the parts are bought" }],
        boxes: [{ x: 0.008, y: 0.115, w: 0.206, h: 0.1 }],
      },
      {
        label: "Views",
        src: img("ws.jpg"),
        title: "Three ways to look at the same model",
        zoom: { scale: 2.4, at: 0.2, x: 0.36 },
        callouts: [{ y: 0.086, text: "Assembled, pulled apart, or one assembly step at a time" }],
        boxes: [{ x: 0.23, y: 0.066, w: 0.155, h: 0.04 }],
      },
      {
        label: "Chat",
        src: img("ws.jpg"),
        title: "Rivet reports what was checked",
        zoom: { scale: 1.9, at: 0.4, x: 0.85 },
        callouts: [{ y: 0.405, text: "56 checks, with the 14 that need a person called out" }],
        boxes: [{ x: 0.755, y: 0.262, w: 0.238, h: 0.285 }],
      },
    ]}
  />
);

function Body() {
  return (
    <>
      <Section id="overview" title="Rivet turns a sentence or a photo into hardware a beginner can build">
        <Prose>
          <p>
            Rivet is a web app for people who want to build a robot and have never chosen a motor or wired a board.
            A person describes a project or uploads a picture, and Rivet answers with a 3D model made of separate
            parts. For a small two-wheel rover, Rivet goes further: a list of parts with store links and prices,
            the wiring, assembly steps and starter code.
          </p>
          <p>
            Four of us built Rivet in two days at SOON, a hackathon in Toronto that teams apply to join, in October
            2026. Rivet took first place overall against 50 other projects. Three teammates built the image interpretation, the engineering checks and the server. I
            designed the interface and the brand, and wrote frontend code alongside them.
          </p>
        </Prose>
        <Video src={img("demo.mp4")} wide />
        <Stats items={stats} />
      </Section>

      <Section id="workspace" title="A prompt opens straight into a 3D workspace">
        <Prose>
          <p>
            The workspace has three panels. The build guide and the parts list sit on the left, the 3D model sits
            in the middle, and a chat with Rivet sits on the right. The chat reads the prompt, reports what Rivet
            built and asks about budget and size.
          </p>
        </Prose>
        {workspaceDeck}
      </Section>

      <Section id="flow" title="I rebuilt one dense studio screen as a guided flow">
        <Prose>
          <p>
            The first version of the app was a single studio screen with every tool visible at once. On the first
            day I retired that screen and rebuilt the frontend as a flow that follows the order of a build:
            review, parts, wiring, buy, build. Each screen has one main action and five or fewer decisions.
          </p>
        </Prose>
        <Figure src={img("old-studio.png")} alt="The first studio screen: a 3D rover between two dense side panels" caption="The first studio screen, before the rebuild." wide />
        <Prose>
          <p>
            On the second day I cut two more screens. A prompt used to pass through a page of clarifying questions
            and a page that showed generation progress. Now the prompt opens the workspace directly, and the
            questions arrive in the chat while the model loads.
          </p>
        </Prose>
        <Gallery>
          <Figure src={img("new.jpg")} alt="The new project page: a prompt box above sample projects" />
          <Figure src={img("ws-buy.jpg")} alt="The workspace with the Buy step open: each part with a price, a store and a checkbox" />
        </Gallery>
      </Section>

      <Section id="language" title="Every status reads in plain words, including the unfinished ones">
        <Prose>
          <p>
            The engineering checks return terms like pass, warn and needs review. I rewrote the interface copy in
            plain language, so a result reads as &ldquo;42 passed, 14 need your eyes&rdquo;. The same pass covered
            limits: a saved example says Rivet did not design the rover from the prompt, a part with no checked
            seller says so, and an unknown price stays unknown.
          </p>
        </Prose>
        <Figure src={img("ws-parts.jpg")} alt="The Parts tab: sixteen components with prices and stores beside the 3D model" wide />
      </Section>

      <Section id="model" title="The model can be pulled apart, stepped through and traced wire by wire">
        <Prose>
          <p>
            The 3D model, the parts list and the assembly steps all come from one build plan, so clicking a part
            in the exploded view opens the same part in the Parts tab. Every rover also gets a printable plastic
            body, shown as a clear shell over the electronics, with files ready for a 3D printer.
          </p>
        </Prose>
        <Video src={img("workspace.mp4")} wide />
        <Gallery>
          <Figure src={img("ws-exploded.jpg")} alt="Exploded view: the rover's boards, battery and wheels pulled apart" />
          <Figure src={img("ws-steps.jpg")} alt="Steps view: step 1 of 11, prepare the chassis, with the chassis outlined" />
          <Figure src={img("ws-wires.jpg")} alt="Wires view: coloured wires running between the boards under the clear body" />
        </Gallery>
      </Section>

      <Section id="landing" title="The landing page starts with the prompt box">
        <Prose>
          <p>
            I drew a new wordmark, set the interface in DM Sans and built light and dark themes from one set of
            design tokens. Maroon is the main colour, and a lavender glow marks the prompt box and progress. The
            hero holds the same prompt box as the app, with two example prompts above. Further down, a model
            assembles as the page scrolls. The scroll model only rotates when dragged, so zooming never fights
            the scroll.
          </p>
        </Prose>
        <Figure src={img("landing.jpg")} alt="The Rivet landing page: Anyone can build exceptional hardware anytime, above a prompt box, with iridescent hardware renders around the edges" wide />
        <Gallery>
          <Figure src={img("land-how.jpg")} alt="The scroll demo: six build steps beside a translucent robot dog" />
          <Figure src={img("land-community.jpg")} alt="The Community gallery: featured builds with names and costs" />
        </Gallery>
      </Section>

      <Section id="standing" title="First place, live online, with one kind of robot supported end to end">
        <Prose>
          <p>
            Rivet won first place overall at SOON Hackathon, against 50 other projects, and is live at userivet.site. The two-wheel rover is
            the only build with checked parts, wiring and code. Other objects, such as drones and robot arms, get
            a 3D concept model, and the site marks them as planned. The screens on this page show the saved rover
            example.
          </p>
        </Prose>
      </Section>

      <Section id="reflection" title="With more time, I would design the community library in more detail">
        <Prose>
          <p>
            <strong>Rivet depends on experienced builders more than our two days showed.</strong> AI models
            sometimes get hardware construction and components wrong. The output only stays trustworthy when
            people who have built hardware before share builds that others can start from, and ideally the models
            Rivet uses would be trained on those builds. We put most of our time into the AI workspace, and the
            community gallery got one page.
          </p>
          <p>
            <strong>I would draw the community flow next.</strong> In the questions after our presentation, many
            of the judges seemed most interested in the builds that people share with each other. With more time
            I would design how a builder publishes a project and how a beginner starts from one.
          </p>
        </Prose>
      </Section>
    </>
  );
}

const rundown: Rundown = {
  beats: [
    {
      text: "Rivet turns a sentence or a photo into a robot a beginner can build: a 3D model made of separate parts, and for a small rover, a parts list with store links, wiring, assembly steps and starter code.",
      visual: <Video src={img("demo.mp4")} wide />,
    },
    {
      text: "Four of us built Rivet in two days. I designed the interface and brand and wrote frontend code. I rebuilt one dense studio screen as a guided flow, then cut the flow down so a prompt opens straight into a 3D workspace.",
      visual: workspaceDeck,
    },
    {
      text: "Rivet took first place overall at SOON Hackathon, against 50 other projects, and is live online. The rover is the only build supported end to end.",
      visual: <Stats items={stats} />,
    },
  ],
};

export const rivet: CaseStudy = {
  meta: {
    slug: "rivet",
    title: "Rivet",
    cover: img("header.jpg"),
    coverBg: "rgb(14, 14, 16)",
    coverClear: 48,
    concept: "Let someone with no hardware experience go from an idea to a robot they can buy parts for and assemble.",
    role: ["Product Designer", "Frontend Developer"],
    duration: ["2 days", "October 2026"],
    scope: ["Interface design", "Brand", "Landing page", "Frontend build"],
    outcome: ["1st Place Overall @ SOON"],
    link: { label: "Open Rivet", href: SITE },
    sections,
  },
  Body,
  rundown,
};
