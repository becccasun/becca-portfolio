import type { CaseStudy } from "./types";
import { loopOnboarding } from "./loop-onboarding";
import { designMcp } from "./design-mcp";
import { featureDiscovery } from "./feature-discovery";
import { agentmail } from "./agentmail";
import { mhacks } from "./mhacks";
import { familyArchive } from "./family-archive";
import { mhacksWebsite } from "./mhacks-website";
import { designNotebook } from "./design-notebook";
import { atomikLight } from "./atomik-light";
import { gentleNight } from "./gentle-night";
import { headspaceResearch } from "./headspace-research";
import { loopGrad } from "./loop-grad";
import { rivet } from "./rivet";
import { meowbot } from "./meowbot";

// In homepage order. Swap a blankCase(...) for the project's own file once it's written.
export const caseStudies: CaseStudy[] = [
  loopOnboarding,
  featureDiscovery,
  rivet,
  designMcp,
  mhacks,
  agentmail,
];

// Shared by direct link only: never listed on the homepage, in the nav, the chat or next/prev links.
export const unlistedCases: CaseStudy[] = [familyArchive, mhacksWebsite, designNotebook, atomikLight, gentleNight, headspaceResearch, loopGrad, meowbot];

export const isUnlisted = (slug: string) => unlistedCases.some((c) => c.meta.slug === slug);

export const getCase = (slug: string) =>
  caseStudies.find((c) => c.meta.slug === slug) ?? unlistedCases.find((c) => c.meta.slug === slug);
