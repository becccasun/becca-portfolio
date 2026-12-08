import { Section, Prose, Stats, Funnel, Decision, Gallery, Figure, Quote } from "@/components/case/blocks";
import ScreenStepper from "@/components/case/ScreenStepper";
import Compare from "@/components/case/Compare";
import LoopSteps from "@/components/case/LoopSteps";
import type { CaseStudy, Rundown } from "./types";
import { withBase } from "@/lib/base";

// Unlisted: the graduate school cut of the two Loop case studies, opened from /grad. One page covers the
// internship as a single line of thinking: the onboarding redesign, then the design system and agent tooling that
// grew out of the redesign. Every fact comes from loop-onboarding.tsx and design-mcp.tsx; nothing here is new.
// Still hers to supply: her own wording for the two questions, and what she wants to look into next.
const ob = (f: string) => withBase(`/work/loop-onboarding/${f}`);
const ds = (f: string) => withBase(`/work/design-mcp/${f}`);
const PROTOTYPE = "https://becccasun.github.io/loop-onboarding-demo/";
const SCREEN = "1383 / 868";

const finalFlow = [
  { label: "Minimum qualifications", src: ob("new-start.jpg") },
  { label: "Registry match", src: ob("new-registry-confirm.jpg") },
  { label: "Prefilled details", src: ob("new-business-info.jpg") },
  { label: "Ownership tree", src: ob("new-contacts-tree.jpg") },
  { label: "Documents", src: ob("new-documents.jpg") },
  { label: "Waiting room", src: ob("new-waitroom.jpg") },
];

const headline = [
  { value: "23 → 9 min", label: "Time to apply, in testing with around 20 staff and select clients" },
  { value: "14", label: "Versions of the onboarding prototype" },
  { value: "20–30", label: "Colleagues using the design skills regularly" },
];

const sections = [
  { id: "overview", title: "Overview" },
  { id: "questions", title: "Two questions" },
  { id: "looked", title: "What I looked at" },
  { id: "eligibility", title: "Eligibility first" },
  { id: "tree", title: "Ownership as a tree" },
  { id: "bet", title: "Reaching people" },
  { id: "agent", title: "The first agent" },
  { id: "making", title: "How I worked" },
  { id: "standing", title: "Where the work stands" },
  { id: "reflection", title: "Reflection" },
];

function Body() {
  return (
    <>
      <Section id="overview" title="One designer at a fintech, on an application form and on the tools to design without me">
        <Prose>
          <p>
            Loop is a Canadian financial technology company that gives small and medium-sized businesses corporate
            cards, foreign exchange and accounts in several currencies. Before a business can use any of that, someone
            has to apply: describe the company and its owners, and have every key person prove their identity. Loop
            then reviews the business, which regulators require of anyone who holds money for a company.
          </p>
          <p>
            I spent the summer of 2026 at Loop as the only designer. I worked with a product manager and three
            engineers, and met often with the chief compliance officer, the risk team and customer service. My first
            project was to redesign that application from start to finish. The second grew out of the first: a
            design system for a company that had none, and a set of tools that let colleagues produce on-brand work
            through their own AI assistants.
          </p>
        </Prose>
        <ScreenStepper steps={finalFlow} />
        <Stats items={headline} />
      </Section>

      <Section id="questions" title="Where does an application lose an applicant's trust, and who can reach a design system?">
        <Prose>
          <p>
            The first question came from the risk team. They kept seeing applications from businesses Loop could never
            serve, such as restricted industries or companies with no revenue yet, that were turned down only after
            the applicant had filled in everything. For a company that runs on trust, finding out at the very end
            that you were never eligible is about the worst experience to give someone.
          </p>
          <p>
            The second question came from watching my colleagues. People who needed design opened Slack and asked me,
            and nobody opened Figma, the tool designers draw in. With no other designer to own a system, a new Figma
            library would sit untouched.
          </p>
        </Prose>
      </Section>

      <Section id="looked" title="I started with the people closest to the form, six competitors and the drop-off numbers">
        <Prose>
          <p>
            Customer service told me the biggest reason people gave up was the amount of typing, and that agents were
            getting on calls to walk applicants through the form. Compliance owned the rules for who has to verify
            their identity, most of which lived in long federal documents and changed with the type of business. I
            also sat in on three client calls.
          </p>
          <p>
            I then signed up for accounts at six other fintechs (Mercury, Ramp in the US and in Canada, Float, Venn
            and Column), took a screenshot of every step and compared them. Almost all of them check eligibility at
            the very start. Loop did not.
          </p>
          <p>
            Last, I pulled data from the vendor that runs Loop&apos;s identity checks. Out of 364 sign-ups in the
            sample, fewer than half finished business verification, and 18 reached the agreements step.
          </p>
        </Prose>
        <Funnel
          stages={[
            { label: "Signed up", value: 364 },
            { label: "Finished business verification", value: 158 },
            { label: "Reached agreements", value: 18 },
          ]}
        />
        <Figure src={ob("old-4-business-contacts.jpg")} alt="The old business contacts step, with a dense block of instructions" caption="The old application, before my redesign." wide />
      </Section>

      <Section id="eligibility" title="The team feared an eligibility check would lengthen the form, so every answer had to be used twice">
        <Prose>
          <p>
            Moving eligibility to the front was the obvious answer to the first question, and the team&apos;s first
            objection was fair: applicants would answer the eligibility questions and then still fill in every
            business detail. That objection shaped the rest of the design. Every answer in the check had to be reused
            later, so the check pays for the time spent on the check.
          </p>
          <p>
            One of the first things the new flow asks for is the business&apos;s name or tax number. While the
            applicant answers the remaining questions, Loop looks the business up in the government registry and
            fills in whatever the registry holds: industry, address, registered directors. The applicant reviews what
            is there and fills the marked gaps. A business too new to be in the registry falls back to a manual form.
          </p>
          <p>
            A check also needs more outcomes than yes and no. Besides a pass, I designed three.
          </p>
        </Prose>
        <Decision
          chose=""
          options={[
            { name: "Hard no", note: "Restricted industries end at a clear exit with a way to contact support." },
            { name: "Soft no", note: "Businesses with no revenue yet are asked to show they are funded, instead of being turned away." },
            { name: "Show us more", note: "Some business structures need one extra document, and the page says which." },
          ]}
        />
        <Gallery>
          <Figure src={ob("new-prerevenue-proof.jpg")} alt="A business with no revenue yet is asked for proof of funding" />
          <Figure src={ob("new-decline.jpg")} alt="A restricted industry sees a clear exit" />
        </Gallery>
      </Section>

      <Section id="tree" title="A paragraph could not explain who owns a company, so I drew the structure">
        <Prose>
          <p>
            The contacts step was the part customers complained about most. Who counts as a key person depends on the
            kind of business: a corporation lists directors, a trust has trustees and beneficiaries, a sole
            proprietorship has one proprietor. The old page explained all of that in a block of text, and many
            applicants did not realise they had to add themselves.
          </p>
          <p>
            The new page draws the structure. The business sits at the top, people and related businesses branch
            below, and directors found in the registry are waiting to be added. The old flow kept people and
            businesses on separate pages, so a parent company that is itself an owner could not be recorded. In the
            tree, a company can be an owner too. In testing, this was one of the parts people understood best.
          </p>
        </Prose>
        <Compare
          before={ob("old-4-business-contacts.jpg")}
          after={ob("new-contacts-tree.jpg")}
          beforeLabel="Before"
          afterLabel="After"
          ratio={SCREEN}
          caption="Before: the old contacts page. After: my redesign."
        />
      </Section>

      <Section id="bet" title="I chose how people would reach the system before I built the system">
        <Prose>
          <p>
            Loop had no design system: no shared set of colours, type and components that keeps a product consistent.
            New screens were built from scratch each time. I weighed three ways to put a system into
            people&apos;s hands.
          </p>
        </Prose>
        <Decision
          chose="Agent-first, served through an MCP"
          options={[
            { name: "A Figma library, then training", note: "The people who needed design were not Figma users. Giving everyone a seat would only add friction." },
            { name: "Engineering owns the system in code", note: "Leaves out everyone who does not write code, and makes visual drift harder to see." },
            { name: "Agent-first, served through an MCP", note: "Figma stays the source for design, and packaged instructions serve everyone else inside the tools they already use." },
          ]}
        />
        <Prose>
          <p>
            An MCP, short for Model Context Protocol, is a way to hand an AI assistant a set of tools and
            instructions. I wrote 15 of these instruction sets, called skills, each with one narrow job: a product
            screen, an email, a sales deck, a review of a flow from the customer&apos;s side. Narrow skills make
            fewer things up and are easier to test.
          </p>
          <p>
            The system underneath had to be legible to a machine. I set up the colour and type values in three
            layers, with a middle layer of names that carry meaning, because I had learned from studying other
            companies&apos; systems that AI agents struggle with raw values and do well with meaningful names.
          </p>
        </Prose>
        <Compare before={ds("cards-light-old.jpg")} after={ds("cards-light-new.jpg")} ratio="2000 / 932" caption="Before: the old product. After: my visual refresh." />
      </Section>

      <Section id="agent" title="The first agent passed its tests twice without doing the work">
        <Prose>
          <p>
            The tooling began with a failure. During the onboarding redesign I pasted a few of Loop&apos;s colour
            codes into an AI coding assistant and asked for a screening page. The page came back looking like any
            fintech: the wrong button shape, the wrong typeface, greens close to Loop&apos;s without being
            Loop&apos;s.
          </p>
          <p>
            I had never built an agent. In a test environment I set up a loop and kept running the loop until the
            results held.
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
            Both failures changed how I verified things: a green check meant nothing until I knew what had passed. I
            connected the agent to the list of Loop&apos;s 114 existing components and to the codebase&apos;s rules,
            so a generated screen had to compile against Loop&apos;s own code. Once that worked end to end, the loop
            became the first skill.
          </p>
        </Prose>
      </Section>

      <Section id="making" title="A clickable prototype was the shared record of every decision">
        <Prose>
          <p>
            Less than a week in, I started building the application as a working prototype in the browser instead of
            as static drawings. There was no written requirements document at first, so the scope kept moving. I
            kept a strict version of every prototype and published each one, so anyone could click through the latest
            flow. The prototype became the reference in every meeting about the project, including one with the chief
            executive and the head of engineering about fitting the flow to regulation.
          </p>
        </Prose>
        <Compare before={ob("onboarding-v1.jpg")} after={ob("onboarding-v3.jpg")} beforeLabel="V1.0" afterLabel="V3.7" caption="Two of the 14 versions: an early draft, then a later one." />
        <Prose>
          <p>
            I tested the design three ways. I sat with people from the growth and risk teams as they went through the
            flow for the first time. About 15 people across the company spent a session trying to break the
            prototype, which surfaced friction I had not accounted for. Then select clients tried the flow alongside
            staff.
          </p>
        </Prose>
      </Section>

      <Section id="standing" title="Shipped, with numbers from testing">
        <Prose>
          <p>
            The onboarding design was approved and has shipped. The fall from 23
            minutes to 9 comes from testing with around 20 staff and select clients, and is a testing figure.
          </p>
          <p>
            For the design tools, 55 people have access and around 20 to 30 use the skills regularly. One project
            team told me that the design work for a task that used to take them around five days now takes one day
            for a task of similar scope. That figure is their own account and covers the design work only, since
            development takes the same time as before. People have kept using the tools since I left.
          </p>
          <p>
            None of the skills publishes anything to customers. I wrote the rule below early, because Loop is
            regulated and the tools would otherwise have been the fastest way to ship subtly wrong things.
          </p>
        </Prose>
        <Quote>
          AI-generated design is allowed when we need to sketch a generic prototype quickly, or when a front-end
          feature needs to ship for testing and a joint engineering and design effort isn&apos;t timely. Anything
          backend, or anything touching user data, stays human and is audited by the risk team.
        </Quote>
      </Section>

      <Section id="reflection" title="What the summer taught me, and what I would redo">
        <Prose>
          <p>
            <strong>Most of the friction sat around the required questions.</strong> Loop has to collect the
            compliance information either way. What I could change was the order, the feedback, the branching and
            what happens after an applicant submits.
          </p>
          <p>
            <strong>The wait is part of the design.</strong> The review takes a median of 3.3 days, and the old flow
            had no screen for that time. A blank review period is where people were getting lost, so the new flow
            ends in a waiting room that shows the status and what to do next.
          </p>
          <p>
            <strong>As the only designer, I should build things that multiply.</strong> The biggest return came from
            building something that lets a company do design without waiting on me.
          </p>
          <p>
            <strong>The hard part was defining good.</strong> Making the agent useful meant writing down which
            components exist, which values are current, which colours are off limits, and what the system must never
            invent.
          </p>
          <p>
            <strong>I would leave a trail of decisions.</strong> Next time I would document every change as I go.
            Some choices, such as a specific word or layout, are not obvious, and whoever picks the work up deserves
            to know why they were made.
          </p>
          <p>
            <strong>I would test more, and measure closer.</strong> I would run more usability tests on the final
            version, and track drop-off for each question instead of each page. Today Loop can see which page someone
            left on and cannot see which question.
          </p>
          <p>
            <strong>I would start with three skills.</strong> Having access did not make everyone a user: 55 people
            could use the tools and fewer than 30 did. I would ship three skills first, measure use, then expand.
          </p>
          <p>
            <strong>What I want to look into next.</strong> The tools let people at Loop produce design work with no designer
            in the room. Which design decisions can be written down as rules for an agent to follow, and which still
            need a person&apos;s judgement?
          </p>
        </Prose>
      </Section>
    </>
  );
}

const rundown: Rundown = {
  lead: <ScreenStepper steps={finalFlow} />,
  beats: [
    {
      text: "As the only designer at Loop, a Canadian fintech, I redesigned the application a business fills in to open an account. Applicants were learning at the very end that they were never eligible.",
      visual: <Figure src={ob("old-4-business-contacts.jpg")} alt="The old business contacts step" caption="The old application, before my redesign." wide />,
    },
    {
      text: "I moved eligibility to the front, reused every answer through the business registry, and drew ownership as a tree. I then built Loop's first design system and 15 narrow AI skills, so colleagues could design without me.",
      visual: <Compare before={ob("old-4-business-contacts.jpg")} after={ob("new-contacts-tree.jpg")} ratio={SCREEN} caption="Before: the old contacts page. After: my redesign." />,
    },
    {
      text: "The design was approved and has shipped. In testing, time to apply fell from 23 minutes to 9.",
      visual: <Stats items={headline} />,
    },
  ],
};

export const loopGrad: CaseStudy = {
  meta: {
    slug: "loop",
    title: "Loop Client Onboarding & Design MCP",
    cover: ob("header.jpg?v=2"),
    coverRatio: "3644 / 756",
    concept: "Redesign how a business applies for a financial account so applicants learn where they stand early, then build the tools that let a company with one designer keep designing.",
    role: ["Sole Product Designer"],
    duration: ["Summer 2026", "Internship"],
    scope: [],
    status: ["Shipped"],
    tools: ["Figma", "Claude Code", "Storybook"],
    link: { label: "Open the onboarding prototype", href: PROTOTYPE },
    sections,
  },
  Body,
  rundown,
};
