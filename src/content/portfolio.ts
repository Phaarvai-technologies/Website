export type Maturity =
  | "Lead product"
  | "Live build"
  | "In validation"
  | "Prototype"
  | "Concept";

export interface PortfolioEntry {
  id: string;
  name: string;
  maturity: Maturity;
  summary: string;
  description: string;
  href: string;
  linkLabel: string;
  sandboxHref?: string;
}

/**
 * The Phaarvai portfolio, in hierarchy order. Maturity labels are honest:
 * "In validation" means the idea is being tested with evidence before any
 * build commitment, "Prototype" means an earlier working prototype shown
 * with a sample-data sandbox, and "Concept" means plans only.
 */
export const portfolio: PortfolioEntry[] = [
  {
    id: "xfactory",
    name: "XFactory",
    maturity: "Lead product",
    summary: "Verified factory capability mapping and spare capacity matching.",
    description:
      "Our lead product. XFactory maps every machine in a factory, verifies what it can do on the ground, and matches new requirements to verified spare capacity across an estate or cluster.",
    href: "/products/xfactory",
    linkLabel: "Explore XFactory",
  },
  {
    id: "viveka",
    name: "Viveka",
    maturity: "Live build",
    summary: "Voice-first document explainer in English, Tamil and Hindi.",
    description:
      "The shared voice and language layer under Phaarvai's products. Viveka explains documents out loud in plain language, and it is how factory teams capture and update XFactory records by phone.",
    href: "/products/viveka",
    linkLabel: "Explore Viveka",
    sandboxHref: "/projects/viveka",
  },
  {
    id: "xploreit",
    name: "XPloreit",
    maturity: "Live build",
    summary: "Computer vision walkthrough and machine identification tooling.",
    description:
      "The tooling under XFactory's capture pipeline: guided phone video walkthroughs, machine identification and nameplate reading, building the draft capability record that our team then verifies.",
    href: "/products/xploreit",
    linkLabel: "Explore XPloreit",
    sandboxHref: "/projects/xploreit",
  },
  {
    id: "vyuha",
    name: "VYUHA",
    maturity: "Concept",
    summary: "A tactical private 5G operations layer, at concept stage.",
    description:
      "A software operations layer concept on partner radio and air-gapped hardware: site planning, guided commissioning, a fused operating picture, energy and cyber monitoring, and a proof log. Plans and wireframes only.",
    href: "/products/vyuha",
    linkLabel: "Explore VYUHA",
    sandboxHref: "/projects/vyuha",
  },
  {
    id: "aiman-knowledge-commons",
    name: "AIMan Knowledge Commons",
    maturity: "Prototype",
    summary: "Shared community knowledge, answered with its sources.",
    description:
      "A prototype commons where members contribute practical know-how, reviewers verify it, and questions are answered with citations you can open.",
    href: "/products/aiman-knowledge-commons",
    linkLabel: "Explore AIMan",
    sandboxHref: "/projects/aiman-knowledge-commons",
  },
  {
    id: "ai-energy-demand-analytics",
    name: "AI Energy Demand Analytics",
    maturity: "Prototype",
    summary: "Demand forecasting, ranked savings and fault flags.",
    description:
      "A prototype that forecasts energy demand for buildings and industrial units, ranks where savings hide, and flags faults from meter and bill data.",
    href: "/products/ai-energy-demand-analytics",
    linkLabel: "Explore energy analytics",
    sandboxHref: "/projects/ai-energy-demand-analytics",
  },
  {
    id: "government-services-ai",
    name: "Government Services AI",
    maturity: "Prototype",
    summary: "Citizen services people can actually follow.",
    description:
      "A prototype for plain-language citizen request intake, officer review with AI assistance, and visible request status from submission to decision.",
    href: "/products/government-services-ai",
    linkLabel: "Explore services AI",
    sandboxHref: "/projects/government-services-ai",
  },
  {
    id: "resilience-resource-optimizer",
    name: "Resilience Resource Optimizer",
    maturity: "Prototype",
    summary: "Resilience resources planned against local risk.",
    description:
      "A prototype that maps flood, heat and outage risk at ward level, plans resources against it, and shows budget trade-offs in a transparency log.",
    href: "/products/resilience-resource-optimizer",
    linkLabel: "Explore the optimizer",
    sandboxHref: "/projects/resilience-resource-optimizer",
  },
  {
    id: "xenergy",
    name: "XEnergy",
    maturity: "In validation",
    summary: "Energy intelligence for foundries, being tested before any build.",
    description:
      "A concept in validation: whether foundries will share energy bill evidence, and what intelligence on top of the verified machine registry would actually help them. No product claims yet, and no build until the evidence says it earns one.",
    href: "/projects",
    linkLabel: "See the project list",
  },
];
