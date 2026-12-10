import { Section, Subhead, Prose, Table, Annotated, Stats, Decision, Gallery, Figure, Quote } from "@/components/case/blocks";
import Compare from "@/components/case/Compare";
import Slideshow from "@/components/case/Slideshow";
import TokenLayers from "@/components/case/TokenLayers";
import FontCompare from "@/components/case/FontCompare";
import LoopSteps from "@/components/case/LoopSteps";
import ScreenCallouts from "@/components/case/ScreenCallouts";
import type { CaseStudy, Rundown } from "./types";
import { withBase } from "@/lib/base";

const img = (f: string) => withBase(`/work/design-mcp/${f}`);

// The finished work, shown first in both versions so the old palette is never the first thing a reader sees.
const finished = (
  <Slideshow
    ratio="2000 / 932"
    slides={[
      { label: "Refreshed product", src: img("cards-light-new.jpg"), ar: 2000 / 932, bg: "rgb(255, 255, 255)" },
      { label: "Button set", src: img("figma-buttons-crop.jpg"), ar: 1120 / 645, bg: "rgb(250, 250, 250)" },
      { label: "Built with a skill", src: img("proto-usd-savings.jpg"), ar: 1909 / 867, bg: "rgb(255, 255, 255)" },
    ]}
  />
);

const sections = [
  { id: "overview", title: "Overview" },
  { id: "before", title: "Starting point" },
  { id: "listening", title: "Listening" },
  { id: "distribution", title: "The bet" },
  { id: "evergreen", title: "Evergreen" },
  { id: "type", title: "Typography" },
  { id: "tokens", title: "Tokens" },
  { id: "agent", title: "The first agent" },
  { id: "skills", title: "Fifteen skills" },
  { id: "rollout", title: "Rollout" },
  { id: "reflection", title: "Reflection" },
];

function Body() {
  return (
    <>
      <Section id="overview" title="One designer, no system, and a company that needed design every day">
        <Prose>
          <p>
            Loop is a Canadian fintech that moves money across borders for businesses that operate globally. When I
            joined as the only designer in Summer 2026, there was no design system. New features and screens were
            vibe coded from scratch, which cost time and slowly pulled the product away from the brand.
          </p>
          <p>
            Canadian business banking is dominated by the big five banks, so a young fintech has to look trustworthy
            and consistent. The inconsistency in Loop&apos;s UI was holding the company back. What Loop did have
            was a lean team that was open to trying new tools, so I decided the most useful thing I could build
            was a system of design tools that the whole company could use without me.
          </p>
          <p>
            Over two months I built Loop&apos;s first design system, led a visual refresh called Evergreen, and built
            an MCP of 15 design skills that lets people across the company produce on-brand work with their own AI
            agents.
          </p>
        </Prose>
        {finished}
        <Stats
          items={[
            { value: "5 days → 1", label: "To design a feature or UX overhaul, as one team reported" },
            { value: "55", label: "People with access to the MCP" },
            { value: "20–30", label: "Regular users across teams" },
            { value: "15", label: "Focused skills" },
          ]}
        />
        <Stats
          items={[
            { value: "74", label: "Colour primitives" },
            { value: "173", label: "Semantic colour tokens, light and dark" },
            { value: "40", label: "Typography tokens" },
            { value: "114", label: "Live components" },
          ]}
        />
      </Section>

      <Section id="before" title="A palette that had drifted away from Loop's brand">
        <Prose>
          <p>
            The closest thing to a standard was a Figma frame of hex codes. There were no variables, no aliases and
            no component library. The brand guide had four greens, but the product also used a set of lilacs and
            light blues, and two of those purples weren&apos;t in the brand guidelines at all. Engineers reached for
            Tailwind defaults, and Inter was the font across production.
          </p>
        </Prose>
        <Figure src={img("old-brand-guide.jpg")} alt="Loop's brand guide colour page" caption="Loop's brand guide from before I joined." />
        <Annotated
          src={img("old-secondary.jpg")}
          caption="The old palette, before my refresh."
          alt="Old secondary brand colours with lilacs and light blues"
          marks={[
            { x: 8, y: 32, note: "Product UI used a dark lilac and a bright purple for buttons and illustrations." },
            { x: 3, y: 65, note: "Even the old docs admitted these two didn't match the brand guidelines or appear anywhere else." },
          ]}
        />
        <Annotated
          src={img("old-untitled-ramp.jpg?v=3")}
          caption="The old Figma kit, before my system."
          alt="The forked Untitled UI brand ramp with mismatched labels"
          marks={[
            { x: 16, y: 78, note: "The Figma kit was a fork of Untitled UI. The swatches had been recoloured green, but the labels still showed Untitled's purple hex codes." },
            { x: 31, y: 21, note: "The main green scored 3.33 for contrast, below the 4.5 needed for small text." },
          ]}
        />
      </Section>

      <Section id="listening" title="Nobody who needed design was opening Figma">
        <Prose>
          <p>
            In my first week I met people across every team, through coffee chats, conversations at their desks and
            Loop&apos;s customer feedback Slack channel.
          </p>
          <ul>
            <li><strong>Growth</strong> reused the same outdated client decks and one-pagers with very little customisation.</li>
            <li><strong>Recruiting</strong> had a careers page that said almost nothing about the office, the benefits or why Loop.</li>
            <li><strong>Engineering</strong> reached for Tailwind defaults because no design source of truth was part of their workflow. UX fell to front-end engineers who rarely had time to think through a whole flow.</li>
          </ul>
          <p>
            People who needed design opened Slack and asked me, and nobody opened Figma. With no
            other designer to own the system, a new Figma library would sit untouched by engineers whose default was
            to build in Claude Code.
          </p>
        </Prose>
      </Section>

      <Section id="distribution" title="How people reach the system matters more than the library">
        <Prose>
          <p>I considered three ways to get the system into people&apos;s hands.</p>
        </Prose>
        <Decision
          chose="Agent-first, served through an MCP"
          options={[
            { name: "A Figma library, then training", note: "The people who needed design output weren't Figma users. Giving everyone a seat would only add friction." },
            { name: "Engineering owns the system in code", note: "Leaves non-designers out, makes visual drift harder to see, and lets AI quietly invent near-copies of tokens." },
            { name: "Agent-first, served through an MCP", note: "Figma stays the design truth, Storybook the engineering truth, and skills serve everyone else inside the tools they already use." },
          ]}
        />
        <Prose>
          <p>
            Agents would read the Figma library through the Figma MCP, check the library against the codebase, and build
            prototypes and components. The same MCP could catch drift, flag confusing token choices, run friction
            reviews and draft pull requests.
          </p>
        </Prose>
      </Section>

      <Section id="evergreen" title="Evergreen: one green, white buttons, and a navy night mode">
        <Prose>
          <p>
            Before building tokens, I led a visual refresh. The lilac and light blue had to go: there were too many
            colours on each page, users had told us they preferred simple, clean interfaces, and the colours
            didn&apos;t add anything to the brand since they barely appear in Loop&apos;s writing outside a little
            marketing material. Secondary buttons and filters became white, and Loop green (#045B3F) became the one
            accent.
          </p>
          <p>
            Dark mode moved from pure black to a deep navy (#070E1A), which is softer on the eyes and lets the green
            and the status colours sit on the navy without glowing.
          </p>
        </Prose>
        <Compare before={img("cards-light-old.jpg")} after={img("cards-light-new.jpg")} ratio="2000 / 932" caption="Before: the old product. After: my Evergreen refresh." />
        <Compare before={img("cards-dark-old.jpg")} after={img("cards-dark-new.jpg")} ratio="2000 / 940" caption="Before: the old product. After: my Evergreen refresh." />
        <Compare before={img("approvals-dark-old.jpg")} after={img("approvals-dark-new.jpg")} ratio="2000 / 931" caption="Before: the old product. After: my Evergreen refresh." />
        <ScreenCallouts
          frame="wide"
          ar={1120 / 645}
          subject="Evergreen button set"
          steps={[
            { label: "Button set", src: img("figma-buttons-crop.jpg"), title: "The Evergreen button set" },
            {
              label: "One accent",
              src: img("figma-buttons-crop.jpg"),
              title: "Loop green became the one accent",
              zoom: { scale: 2, at: 0.21, x: 0.25 },
              callouts: [{ y: 0.21, text: "#045B3F" }],
              boxes: [{ x: 0.043, y: 0.069, w: 0.075, h: 0.278 }],
            },
            {
              label: "White",
              src: img("figma-buttons-crop.jpg"),
              title: "Secondary buttons and filters became white",
              note: "The lilac and light blue had to go.",
              zoom: { scale: 2, at: 0.21, x: 0.25 },
              callouts: [{ y: 0.21, text: "Users had told us they preferred simple, clean interfaces" }],
              boxes: [{ x: 0.209, y: 0.069, w: 0.075, h: 0.278 }],
            },
          ]}
        />
      </Section>

      <Section id="type" title="A typeface that's clean enough for finance, with some personality">
        <Prose>
          <p>
            Loop&apos;s brand face, Articulat CF, couldn&apos;t be used in the product, since we had no licence for
            product use. That left Inter, which production had defaulted to. Inter is extremely accessible but also
            everywhere, and the font made Loop look like every other app.
          </p>
          <p>
            I chose DM Sans, which is clean enough for a fintech, with a slightly grotesque, modern feel in places
            that gives Loop a bit of character. DM Sans is open source, so the font works in Figma, in code and in every
            tool the agents use.
          </p>
        </Prose>
        <FontCompare />
        <Prose>
          <p>
            Every text style is driven by variables for size, line height and tracking, so nothing is typed by hand.
            The 65 old one-off text styles were deleted and replaced by 40 typography tokens.
          </p>
        </Prose>
        <Figure src={img("figma-typography.jpg")} alt="Typography page in the Loop design system" wide />
      </Section>

      <Section id="tokens" title="Three layers of tokens, so agents read meaning instead of hex codes">
        <Prose>
          <p>
            I set up tokens in three layers: brand values at the bottom, aliases in the middle, and mappings at the
            surface. Two layers would have been enough for a lean team with one product, but this system was going to
            be used by AI agents. From studying how other companies built theirs, I learned that agents struggle
            with raw values but do well with names that carry meaning, which is what the alias layer gives
            them.
          </p>
        </Prose>
        <TokenLayers
          rows={[
            { brand: "brand-600", hex: "#004932", alias: "bg-brand-solid", use: "Primary button fill" },
            { brand: "brand-700", hex: "#003926", alias: "bg-brand-solid_hover", use: "Primary button, hovered" },
            { brand: "brand-500", hex: "#045B3F", alias: "border-brand", use: "Focused input border" },
          ]}
        />
        <Table
          head={["Layer", "Count", "What each layer holds"]}
          rows={[
            ["Colour primitives", 74, "Brand, grey and status ramps"],
            ["Semantic colour tokens", 173, "Text, background, border and component roles, each with a light and dark value"],
            ["Typography tokens", 40, "DM Sans sizes, line heights and tracking"],
          ]}
        />
        <Prose>
          <p>
            The tokens sync from Figma to Storybook through a token pipeline. In the last check, 246 of 247 colour
            tokens matched Figma exactly, and the one difference was notation, not value. That pipeline is what makes
            the MCP believable: if design and code drift apart, engineers stop trusting the library and
            agent-generated work stops being credible.
          </p>
        </Prose>
        <Slideshow
          ratio="3 / 1"
          slides={[
            { label: "Light", src: img("figma-matrix-light.jpg"), ar: 3200 / 1002, bg: "rgb(246, 247, 249)" },
            { label: "Dark", src: img("figma-matrix-dark.jpg"), ar: 3200 / 1002, bg: "rgb(246, 247, 249)" },
          ]}
        />
      </Section>

      <Section id="agent" title="A failed onboarding screen became the first agent">
        <Prose>
          <p>
            The MCP started while I was redesigning Loop&apos;s onboarding. I pasted a few production hex codes into
            Claude Code and asked for a screening page. The page came back looking like generic fintech: pill buttons
            instead of Loop&apos;s radius, a generic sans-serif instead of DM Sans, and greens that came close to
            Loop&apos;s tokens without using them.
          </p>
          <p>
            I had never built an agent or written a skill. In a sandbox, I set up a loop and kept running the loop until the results held.
          </p>
        </Prose>
        <LoopSteps
          steps={["Write a screen spec", "Generate code", "Compile the code", "Test the output", "Correct and repeat"]}
          failures={[
            { title: "False success", note: "One run reported success after writing an empty file, because the script swallowed a malformed response." },
            { title: "Wrong pass", note: "Another passed only because the agent had quietly fallen back to plain HTML instead of Loop components." },
          ]}
        />
        <Prose>
          <p>
            Both failures changed how I verified things: a green check meant nothing until I knew what had
            passed. I connected the agent to Loop&apos;s Storybook manifest of 114 components and the
            repository&apos;s rules (semantic tokens only, no made-up imports, no invented components), so generated screens
            had to compile against Loop&apos;s codebase. Once that worked end to end, I turned the loop into the first skill.
          </p>
        </Prose>
      </Section>

      <Section id="skills" title="Fifteen narrow skills, each with one job">
        <Prose>
          <p>
            Narrow skills hallucinate less, are easier to test, and each one maps to a kind of request that comes up at Loop.
            None of them publishes to production. Skills that make product UI are checked against the code; skills
            that make content are checked by a person.
          </p>
        </Prose>
        <Table
          head={["Skill", "Use for", "Checked by"]}
          rows={[
            ["loop-design-system", "The reference every other skill builds on: colour, type, layout, radius, token rules", "Reference, not output"],
            ["generate-loop-ui", "Product screens and components using Loop's components", "Type check and render"],
            ["prototype-loop-ui", "Throwaway product prototypes in a sandbox", "Type check and render"],
            ["spec-loop-feature", "Turns a one-line idea into a build spec, then stops for review", "Person"],
            ["rebrand-to-loop", "Re-skins a vibe-coded page into Loop's system", "Person"],
            ["loop-marketing-subpage", "New bankonloop.com sub-page prototypes", "Browser review"],
            ["loop-email-template", "On-brand SendGrid emails with automatic dark mode", "Email client preview"],
            ["loop-brand-deck", "Editable sales and marketing decks", "Person"],
            ["loop-social-post", "LinkedIn, X and Instagram posts with captions and alt text", "Person"],
            ["loop-design-qa", "Reviews a screen or pull request against the system", "Person"],
            ["loop-ux-friction-review", "Walks a flow as Loop's target customer and reports the friction", "Person"],
            ["loop-compliance-review", "Reviews a surface as a Canadian fintech compliance lead", "Person"],
            ["reconcile-loop-design-system", "Audits code against design tokens", "Report against code"],
            ["loop-ui-copy", "Microcopy in Loop's voice, with French", "Person"],
            ["loop-screen-states", "Finds and builds missing loading, empty, error and pending states", "Type check and render"],
          ]}
        />

        <Subhead>prototype-loop-ui, for engineers and PMs</Subhead>
        <Prose>
          <p>
            Engineers and PMs use prototypes built from Loop&apos;s components as a visual target for new work, like these savings
            account pages. They&apos;re starting points, not production code.
          </p>
        </Prose>
        <Gallery>
          <Figure src={img("proto-usd-savings.jpg")} alt="USD savings account prototype" />
          <Figure src={img("proto-cad-savings.jpg")} alt="CAD savings account prototype with empty states" />
        </Gallery>

        <Subhead>loop-email-template, for every email Loop sends</Subhead>
        <Prose>
          <p>
            Loop had more than 200 SendGrid templates with weak hierarchy, retired domains and generic type. The skill
            uses a shared set of blocks with Outlook support, dark mode and a 600px card. I rebuilt all 200+
            templates with DM Sans, #045B3F buttons, current footers and updated bankonloop.com links. The skill never
            invents amounts, codes, dates, offers or legal copy.
          </p>
        </Prose>
        <Gallery>
          <Figure src={img("email-old-1.jpg")} alt="An old plan upgrade email" caption="Old template." />
          <Figure src={img("email-old-2.jpg")} alt="An old payment complete email" caption="Old template." />
          <Figure src={img("email-new.jpg")} alt="A rebuilt payment completed email" caption="My rebuilt template." />
        </Gallery>

        <Subhead>loop-brand-deck, for growth</Subhead>
        <Prose>
          <p>
            Growth can generate editable sales and marketing decks from the same tokens and 46 brand assets, instead
            of rebuilding slides from screenshots, so their time goes into personalising the outreach.
          </p>
        </Prose>

        <Subhead>loop-ux-friction-review, for anyone with a flow</Subhead>
        <Prose>
          <p>
            Share a prototype, a staging link or a set of screenshots, and the skill walks the flow in character as
            Loop&apos;s target customer and reports where the flow gets stuck. The review gives people without a designer nearby a
            first round of UX feedback.
          </p>
        </Prose>

        <Quote>
          AI-generated design is allowed when we need to sketch a generic prototype quickly, or when a front-end
          feature needs to ship for testing and a joint engineering and design effort isn&apos;t timely. Anything
          backend, or anything touching user data, stays human and is audited by the risk team.
        </Quote>
        <Prose>
          <p>
            I wrote that rule early. Without that rule, the MCP would have become the fastest way to ship subtly wrong things
            at a regulated fintech.
          </p>
        </Prose>
      </Section>

      <Section id="rollout" title="Meeting people in the tools they already use">
        <Prose>
          <p>
            I deployed the MCP to Loop&apos;s GitHub and Vercel, and people connected to the MCP from Claude Code with one
            command. Engineers were already comfortable in a terminal. For customer success, growth, sales and
            recruiting, I ran live demos, helped people set up their terminals, and taught some prompting basics.
          </p>
          <p>
            Teaching non-technical people to use a command line turned out to be the hardest part, so I also brought
            the design system into Claude Design and Retool. Those friendlier tools became the way in for most people
            outside engineering.
          </p>
          <ul>
            <li>The customer success team was generating documents the same week.</li>
            <li>The engineering lead used the deck skill for pager-duty workshops.</li>
            <li>Senior developers used the prototype skill for new product flows, like the credit application page.</li>
            <li>After the new email templates went live, the CEO shared that customers were reading them and sending more feedback.</li>
            <li>Since I left, people have kept using the MCP, including for LinkedIn posts.</li>
          </ul>
          <p>
            55 people have access, and around 20 to 30 use the skills regularly across teams. One project team told me
            that design work that used to take them around five days, like a new feature or a UX overhaul, now takes
            one day for a task of similar scope. That figure is their own account and covers the design work only.
            Development takes the same time as before. The onboarding
            redesign was built on the system too, and has shipped.
          </p>
          <p>
            The MCP also turned into a diagnostic for the system itself. Missing components, missing typography and
            layout primitives, and tokens that defaulted to black all showed up the moment a skill tried to use the
            system and failed.
          </p>
        </Prose>
      </Section>

      <Section id="reflection" title="What I'd carry into the next one">
        <Prose>
          <p>
            <strong>As the only designer, build things that multiply.</strong> The biggest return came from
            building something that lets a company do design without waiting on me.
          </p>
          <p>
            <strong>Next time I&apos;d start with three skills.</strong> I&apos;d ship prototypes, email and decks first,
            measure use, then expand. Having access didn&apos;t make everyone a user.
          </p>
          <p>
            <strong>Automate the boring checks.</strong> I tested 200+ emails by hand across Gmail, Outlook, Apple
            Mail and iOS. A tool like Litmus would have saved days. And a live connection to Storybook, instead of an
            exported manifest, would keep every skill in sync automatically.
          </p>
          <p>
            <strong>The hard part is defining good.</strong> That meant writing down which components exist, which tokens are current,
            which colours are off limits, and what the system must never invent.
          </p>
        </Prose>
      </Section>
    </>
  );
}

const rundown: Rundown = {
  lead: finished,
  beats: [
    {
      text: "Loop, a Canadian fintech, had no design system when I joined as the only designer. Screens were built from scratch each time, and the product was drifting away from the brand.",
      visual: <Figure src={img("old-secondary.jpg")} alt="Loop's old secondary colours: lilacs and light blues that the brand guide never listed" caption="The old palette, before my refresh." wide />,
    },
    {
      text: "I built Loop's first design system, led a visual refresh called Evergreen, and packaged the system as an MCP of 15 design skills, so anyone at the company can produce on-brand work from an AI agent.",
      visual: (
        <>
          <Compare before={img("cards-light-old.jpg")} after={img("cards-light-new.jpg")} ratio="2000 / 932" caption="Before: the old product. After: my Evergreen refresh." />
          <Figure src={img("proto-usd-savings.jpg")} alt="A USD savings account prototype made with the prototype skill" wide />
        </>
      ),
    },
    {
      text: "55 people have access and 20 to 30 use the skills regularly. One team reported that designing a feature or UX overhaul went from five days to one.",
      visual: (
        <>
          <Stats
            items={[
              { value: "5 days → 1", label: "To design a feature or UX overhaul, as one team reported" },
              { value: "55", label: "People with access to the MCP" },
              { value: "20–30", label: "Regular users across teams" },
              { value: "15", label: "Focused skills" },
            ]}
          />
        </>
      ),
    },
  ],
};

export const designMcp: CaseStudy = {
  meta: {
    slug: "design-mcp",
    title: "Design MCP + Agentic Design System",
    cover: img("header.jpg"),
    coverBg: "#a9d3bf",
    coverClear: 48,
    concept: "A design system only helps the people who can reach the system, so I built the layer that brings Loop's system into the tools the whole company already works in.",
    role: ["Product Designer", "Design Systems"],
    duration: ["2 months", "Summer 2026"],
    scope: ["Design system", "Design MCP", "Token refresh"],
    tools: ["Figma", "Claude Code", "Storybook"],
    sections,
  },
  Body,
  rundown,
};
