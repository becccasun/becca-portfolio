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

// In previous and next order: the homepage grid first, then the two older projects under "More work".
// Horizon goes after designMcp and Sentinel after mhacks once those case studies are written.
export const caseStudies: CaseStudy[] = [
  loopOnboarding,
  designMcp,
  rivet,
  mhacks,
  featureDiscovery,
  agentmail,
];

// Shared by direct link only: never listed on the homepage, in the nav, the chat or next/prev links.
export const unlistedCases: CaseStudy[] = [familyArchive, mhacksWebsite, designNotebook, atomikLight, gentleNight, headspaceResearch, loopGrad];

export const isUnlisted = (slug: string) => unlistedCases.some((c) => c.meta.slug === slug);

export const getCase = (slug: string) =>
  caseStudies.find((c) => c.meta.slug === slug) ?? unlistedCases.find((c) => c.meta.slug === slug);
