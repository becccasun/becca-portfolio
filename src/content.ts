// All copy and project data lives here. Everything is placeholder: swap in your own.

// Selected works, in display order. Each opens /work/<slug>. Entries without an image show a
// blank panel. Every card uses one frame: the flat colour `bg` from the project, with `image` (the key
// screen, 946:514) inset in it. `video` plays in the same inset on hover. `blurb` is the caption. A `draft` entry stays out of the grid,
// the chat cards and everything else until its case study is finished: delete the flag to publish.
type Work = { slug: string; title: string; kicker?: string; blurb?: string; image?: string; video?: string; fit?: "contain"; bg?: string; pad?: string; comingSoon?: boolean; draft?: boolean };
const workList: Work[] = [
  { slug: "loop-onboarding", title: "Loop Client Onboarding", kicker: "PRODUCT DESIGN INTERN, SUMMER 2026", blurb: "I moved the eligibility check to the start and let the business registry fill in the form. Time to apply fell from 23 to 9 minutes in testing. Shipped.", image: "/works/cards/loop-onboarding.webp", bg: "#D9F5E6" },
  { slug: "design-mcp", title: "Loop design system and MCP", kicker: "PRODUCT DESIGN INTERN, SUMMER 2026", blurb: "Loop's first design system, plus 15 Claude Code skills. 55 people have access and 20 to 30 use them regularly.", image: "/works/cards/design-mcp.webp", bg: "#045B3F" },
  { slug: "horizon", title: "Horizon", kicker: "[ROLE], NASA SUITS [YEAR]", blurb: "An AI assistant for astronauts, designed for NASA's SUITS challenge. Presented to astronauts in Houston.", draft: true },
  { slug: "rivet", title: "Rivet", kicker: "1ST PLACE OVERALL @ SOON, FALL 2026", blurb: "Describe a robot or upload a photo and get a 3D model. For a two-wheel rover it also gives a parts list, wiring and assembly steps. Built in 2 days.", image: "/works/cards/rivet.webp", video: "/works/cards/rivet.mp4", bg: "#9B2A3E" },
  { slug: "mhacks", title: "MHacks 2026 brand and site", kicker: "DESIGN CHAIR, 2026", blurb: "Design chair for Michigan's hackathon. I designed and coded mhacks.org and two mini games. About 600 hackers came.", image: "/works/cards/mhacks.webp", video: "/works/cards/mhacks.mp4", bg: "#C9A0C4" },
  { slug: "sentinel", title: "Sentinel", kicker: "[ROLE], RAMP HACKATHON [YEAR]", blurb: "A personal finance tool for consumers, built at Ramp's invite-only hackathon in NYC. [Result, if any.]", draft: true },
];
export const works = workList.filter((w) => !w.draft);

// Older projects, off the grid. Their pages stay live, and the chat can still show their cards.
export const moreWorks: Work[] = [
  { slug: "feature-discovery", title: "Feature Discovery UX Research", kicker: "LEAD UX RESEARCHER AND PROJECT MANAGER, WINTER 2026", blurb: "Research for Embedder, a YC S25 startup. 23 sessions and 7 recommendations.", image: "/works/embedder.png" },
  { slug: "agentmail", title: "AgentMail Product Demo", kicker: "PRODUCT DESIGNER, FALL 2025", blurb: "Interactive demo for AgentMail, a YC S25 email API for agents. Two-week design sprint.", image: "/works/agentmail.png" },
];

// The /grad page: six pieces for graduate school applications, in reading order. The wording is
// Rebecca's. `cases` lists the case studies a piece opens; a piece with none stays off the page
// until its case study is written. `field` is the discipline, shown under the title.
// A short statement under the page title: what Rebecca wants to study and why these six. Hers to write;
// the page leaves the space out while this is empty.
export const gradStatement = "I want to study the methods and mediums of design technology, so I can turn my human-centered ideas into something tangible.";

// `detail` follows the field after a comma: the year, and who made the piece. No middle dots.
export const gradWorks: { title: string; field: string; detail?: string; blurb: string; image?: string; video?: string; fit?: "contain"; cases: { slug: string; label: string }[] }[] = [
  { title: "MHacks Website", field: "Web design and brand direction", detail: "2026, designed and coded the front end as design chair", blurb: "A public-facing marketing site I designed for the largest student-run hackathon in the Midwest. I also directed the nature-themed branding for this year.", image: "/work/mhacks/hover-poster.jpg?v=4", video: "/work/mhacks/hover.mp4?v=4", cases: [{ slug: "mhacks-website", label: "Read the case study" }] },
  { title: "Design Notebook", field: "Print and editorial", detail: "2024 to 2025, solo", blurb: "I manually curate one physically printed publication every year to document my works and learnings across design disciplines. Two are public, and a third is on the way.", image: "/work/design-notebook/map-cover.png", cases: [{ slug: "design-notebook", label: "Read the case study" }] },
  { title: "Loop Client Onboarding & Design MCP", field: "Product design and design systems", detail: "2026, sole designer during an internship", blurb: "My internship project, where I researched, redesigned and developed client-facing onboarding flows and UI/UX experiences as the only designer at a fintech startup.", image: "/works/loop-onboarding.jpg?v=2", cases: [{ slug: "loop", label: "Read the case study" }, { slug: "loop-onboarding", label: "Client Onboarding in full" }, { slug: "design-mcp", label: "Design MCP in full" }] },
  { title: "Atomik Light", field: "Painting and physical product", detail: "2026, solo", blurb: "A monthly mail club that stemmed from my love for oil painting and for nature. From the second issue, the sticker that seals each envelope carries an NFC chip a phone can tap.", image: "/work/atomik-light/studio.jpg", cases: [{ slug: "atomik-light", label: "Read the case study" }] },
  { title: "\u201cInto that Gentle Night\u201d", field: "Architecture", detail: "2025, team of three", blurb: "An architecture competition project telling the story of the lingering memories of a person on their deathbed, in the form of a black-and-white cityscape.", image: "/work/gentle-night/aerial.jpg", cases: [{ slug: "gentle-night", label: "Read the case study" }] },
  { title: "Headspace Research", field: "User research", detail: "2026, team of four", blurb: "A group project for SI 303, a qualitative research class at the University of Michigan. We interviewed students about how they handle stress, then tested the Headspace app with twelve people.", image: "/work/headspace-research/thumb.jpg", cases: [{ slug: "headspace-research", label: "Read the case study" }] },
];

// Credits band along the bottom of the hero
export const heroBand = {
  tagline: "Rebecca is a full-stack designer building artful experiences.",
  // Work first, then school (a divider between them in the header deck and phone menu),
  // each newest first. yc: backed by Y Combinator (shown as a small orange Y badge)
  roles: [
    { text: "Product Design Intern @ Loop", years: "2026", logo: "/logos/loop.png", group: "work" },
    { text: "Design Consultant @ Embedder", years: "2026", logo: "/logos/embedder.png", yc: true, group: "work" },
    { text: "Design Consultant @ Aspect", years: "2026", logo: "/logos/aspect.png", yc: true, group: "work" },
    { text: "Design Consultant @ AgentMail", years: "2025", logo: "/logos/agentmail.png", yc: true, group: "work" },
    { text: "Design Chair @ MHacks", years: "2026", logo: "/logos/mhacks.png", group: "school" },
    { text: "UX + AI @ UMich", years: "2024–", logo: "/logos/umich.png?v=2", group: "school" },
  ],
};

export const site = {
  name: "Rebecca Sun",
  role: "Product Designer",
  // Work scrolls to the homepage grid; About, Play and Writing are their own pages.
  nav: [
    { label: "Work", href: "/#work" },
    { label: "About", href: "/about" },
    { label: "Play", href: "/play" },
    { label: "Writing", href: "/writing" },
  ],
  // hero tagline; empty means none (removed for now — the zine strips carry the hero)
  heroLead: "",
  // optional grey second line under the tagline; empty means none
  heroBody: "",
};

export type Project = {
  name: string;
  tags: string[];
  title: string;
  accent: string;
  mockup: "phones" | "desktop";
  hue: [string, string];
  quote: string;
  author?: { name: string; role: string };
  badges?: string[];
  impact?: { value: string; label: string; delta: string }[];
};

export const projects: Project[] = [
  {
    name: "Project One",
    tags: ["iOS app", "Consumer", "Product design", "Strategy"],
    title: "A one-line summary of the first project",
    accent: "rgb(163, 119, 8)",
    mockup: "phones",
    hue: ["#f6d98b", "#8fd3c7"],
    quote:
      "A placeholder pull quote from press or a client that describes what the product does and why it mattered.",
    badges: ["Award placeholder", "#1 Placeholder of the Week"],
    impact: [
      { value: "00%", label: "metric one", delta: "00% higher than baseline" },
      { value: "0.0%", label: "metric two", delta: "00% higher than baseline" },
      { value: "00%", label: "metric three", delta: "00% higher than baseline" },
    ],
  },
  {
    name: "Project Two",
    tags: ["Web app", "B2B", "Product design"],
    title: "A one-line summary of the second project",
    accent: "rgb(57, 77, 158)",
    mockup: "desktop",
    hue: ["#bcd6f5", "#5fb3c4"],
    quote:
      "A placeholder testimonial from a founder or product lead about the collaboration and its outcome.",
    author: { name: "Client Name,", role: "Role at Company" },
  },
  {
    name: "Project Three",
    tags: ["iOS app", "Consumer", "Product design"],
    title: "A one-line summary of the third project",
    accent: "rgb(227, 67, 9)",
    mockup: "phones",
    hue: ["#ffc2a8", "#f07a5a"],
    quote:
      "Another placeholder quote. Keep it to three or four lines so the column stays balanced against the title.",
  },
  {
    name: "Project Four",
    tags: ["Web app", "B2B", "AI"],
    title: "A one-line summary of the fourth project",
    accent: "rgb(30, 148, 150)",
    mockup: "desktop",
    hue: ["#c9eee9", "#6cc3bf"],
    quote:
      "A final placeholder testimonial that talks about speed, clarity and the product that shipped.",
    author: { name: "Client Name,", role: "Role at Company" },
  },
];

export const stats = [
  [{ value: 10, suffix: "", label: "Years in the field" }],
  [
    { value: 5, suffix: "", label: "Years independent" },
    { value: 30, suffix: "+", label: "Teams worked with" },
    { value: 70, suffix: "%", label: "Repeat clients" },
  ],
  [
    { value: 1, suffix: "", label: "Side project shipped" },
    { value: 999, suffix: "", label: "Cups of coffee" },
  ],
];

export const about = {
  heading: "I help teams:",
  points: [
    "Frame fuzzy product problems",
    "Turn ideas into working experiences",
    "Prototype, test and ship quickly",
    "Pair closely with engineering",
  ],
  location: "Based in City, Country. Working with teams anywhere.",
};

export const services = {
  left: { label: "What I work on", items: ["Product direction", "Product design", "Zero-to-one products", "Messy problems"] },
  right: { label: "Product types", items: ["AI tools", "Mobile apps", "Web apps", "Complex workflows"] },
};

export const letter = {
  heading: ["A heading for", "your short letter"],
  paragraphs: [
    "Open with a sentence or two about the kind of situations you are usually brought into.",
    "Then a paragraph about your background: how long you have been doing this and where.",
    "A paragraph about how you work with a team, rather than what you hand over.",
    "Close with an invitation to get in touch.",
    "Sign-off.",
  ],
  signature: ["With love from City,", "Your Name"],
};

export const faq = {
  title: "Frequently asked questions",
  items: [
    { q: "What is working together like?", a: "Placeholder answer. Describe the rhythm of a typical engagement." },
    { q: "How long do projects run?", a: "Placeholder answer. Give a typical range and what drives it." },
    { q: "How is pricing structured?", a: "Placeholder answer. Explain the model without listing numbers." },
    { q: "Do you take every project?", a: "Placeholder answer. Say what makes a good fit." },
    { q: "Tell me about the side project?", a: "Placeholder answer. One or two lines and a link." },
    { q: "I have another question. Where do I ask?", a: "Placeholder answer. Point to email or the booking link." },
  ],
};

export const askAi = {
  kicker: "Need more context?",
  title: "Ask an assistant whether I'm a good fit for your project",
  buttons: ["Ask ChatGPT", "Ask Claude", "Ask Google"],
};

// Hero stamps. Names, dates and artwork are placeholders: swap freely.
// Art lives in a 100 × 125 box; the panel is x 8–92, y 8–114.5. Shapes are blurred by `blur`.
export type GeneratedArt = {
  from: string;
  to: string;
  blur: number;
  shapes: { cx: number; cy: number; rx: number; ry: number; fill: string; rot?: number; o?: number }[];
};
/** A real image, cropped to fill the art panel. `align` is an SVG preserveAspectRatio
    alignment (default "xMidYMid") for choosing which part of a wider image shows. */
export type ImageArt = { image: string; align?: string };

export type StampData = {
  /** not printed on the stamp; read out as the stamp button's label */
  name: [string, string];
  date: string;
  art: GeneratedArt | ImageArt;
};

export const stamps: StampData[] = [
  // Rebecca's paintings (web copies in public/stamps). Names are placeholders; dates
  // follow the photo folders where they say a month, the capture date otherwise.
  { name: ["Green", "Hills"], date: "08/2026", art: { image: "/stamps/hills.jpg" } },
  { name: ["Blue", "Orchids"], date: "08/2026", art: { image: "/stamps/orchids.jpg" } },
  { name: ["Lily", "Pads"], date: "08/2026", art: { image: "/stamps/lily-pads.jpg" } },
  // landscape painting: the portrait stamp shows its middle (earth's edge, the comet, the stars)
  { name: ["Shooting", "Star"], date: "07/2026", art: { image: "/stamps/space.jpg", align: "xMidYMid" } },
];
