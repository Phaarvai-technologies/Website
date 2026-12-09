export type Maturity = "Lead product" | "Live build" | "In validation" | "Concept";

export interface PortfolioEntry {
  id: string;
  name: string;
  maturity: Maturity;
  summary: string;
  description: string;
  href: string;
  linkLabel: string;
}

/**
 * The Phaarvai portfolio, in hierarchy order. Maturity labels are honest:
 * "In validation" means the idea is being tested with evidence before any
 * build commitment, and "Concept" means plans only.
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
    href: "/#viveka",
    linkLabel: "Viveka on the homepage",
  },
  {
    id: "xploreit",
    name: "XPloreit",
    maturity: "Live build",
    summary: "Computer vision walkthrough and machine identification tooling.",
    description:
      "The tooling under XFactory's capture pipeline: guided phone video walkthroughs, machine identification and nameplate reading, building the draft capability record that our team then verifies.",
    href: "/products/xfactory#verification",
    linkLabel: "How verification works",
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
  {
    id: "vyuha",
    name: "VYUHA",
    maturity: "Concept",
    summary: "A tactical 5G operations layer, at concept stage.",
    description:
      "A software operations layer concept for tactical 5G deployments: site planning, commissioning and a fused operating picture. Plans only at this stage; nothing has been sent to any partner.",
    href: "/projects",
    linkLabel: "See the project list",
  },
];
