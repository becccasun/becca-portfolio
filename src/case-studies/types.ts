import type { ComponentType, ReactNode } from "react";

// One case study: the header facts plus a Body component written with the blocks in
// components/case/blocks. `sections` drives the contents list; each id must match a
// <Section id> in the Body.
export type CaseMeta = {
  slug: string;
  title: string;
  cover?: string;
  /** "contain" shows the whole cover on `coverBg` instead of cropping it to fill */
  coverFit?: "contain";
  coverBg?: string;
  /** a banner drawn at this width / height: the cover takes the banner's shape so the whole picture shows */
  coverRatio?: string;
  /** keeps the cover picture below the header's frosted strip: the picture starts under the nav and crops from the bottom */
  /** pass a number to set how far down the picture starts, in px (default 96); a smaller value lets the top fade a little */
  coverClear?: boolean | number;
  /** which part of a cropped cover stays in view, as a CSS object-position, e.g. "center 30%" */
  coverPosition?: string;
  concept?: string;
  role: string[];
  duration: string[];
  scope: string[];
  /** replaces the Scope column in the header with a Status column */
  status?: string[];
  // Fourth fact column: Toolkit when `tools` is set, otherwise Outcome.
  outcome?: string[];
  tools?: string[];
  /** a link out shown under the facts, e.g. the live prototype */
  link?: { label: string; href: string };
  sections: { id: string; title: string }[];
};

// The TL;DR view: two or three beats, each a short paragraph followed by the visual that carries it.
// Keep the text of all beats together under 100 words (about 20 seconds of reading), and only
// use facts that are already in the Body. `credit` is for photo credits when a beat shows photos.
export type RundownBeat = { text: string; visual?: ReactNode };
// `lead` is the finished design, shown before the first beat so the TL;DR never opens on an old screen.
export type Rundown = { lead?: ReactNode; beats: RundownBeat[]; credit?: string };

export type CaseStudy = { meta: CaseMeta; Body: ComponentType; rundown?: Rundown };
