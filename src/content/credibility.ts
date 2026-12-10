/**
 * Credibility layer: founder experience, partners and registrations.
 *
 * Rules (set by Praveen, 9 Dec 2026):
 * - Founder experience is described only as the founder's experience from
 *   earlier roles. No employer or programme is ever named, and no code, IP
 *   or results from that work are claimed for Phaarvai.
 * - Partners: NVIDIA Inception membership and AWS Activate credits are real
 *   and may be stated. Google and Microsoft are platforms Phaarvai builds
 *   on only; no credits, partnership or support may be claimed for them.
 */
export const credibility = {
  experience: {
    label: "Credibility",
    title: "Built on experience",
    intro:
      "Phaarvai is a young company. The judgement behind it is not new. Our founder, Praveen Ashok Kumar, brings 14+ years in technology and programme delivery, a master's degree from New York University, PMP certification, and co-authored peer-reviewed research. The experience that carries into Phaarvai is a way of working:",
    areas: [
      {
        title: "Requirements and delivery planning",
        description:
          "Defining what a system must do, in what order, with acceptance criteria set before the building starts, and a plan the whole team can see.",
      },
      {
        title: "Partner and stakeholder coordination",
        description:
          "Aligning multiple organisations, funders and delivery teams around one plan, one set of measures, and one line of truth.",
      },
      {
        title: "Data quality and evaluation",
        description:
          "Defining the measures before the build, checking the quality of the data underneath them, and evaluating honestly whether a system works in operation.",
      },
      {
        title: "Readiness for operational use",
        description:
          "Taking systems from prototype to something operators can rely on, and knowing what that transition demands of the technology and the team.",
      },
    ],
    note: "That experience comes from earlier roles. Those projects are not Phaarvai projects, and none of their code, data or results are used here. What carries into Phaarvai is the discipline: how to scope, build, evaluate and run systems that have to work in the real world.",
  },
  partners: {
    label: "Partners & supporters",
    items: [
      {
        name: "NVIDIA Inception",
        detail: "Member, active. Programme support and training credits for AI startups.",
      },
      {
        name: "AWS Activate",
        detail: "Programme support, including cloud credits. Phaarvai builds and runs on AWS.",
      },
    ],
    platformsLine:
      "We also build on Google Cloud and Microsoft Azure. Those are platforms we use, not supporters: no credits or partnership support are claimed for them.",
  },
  registrations: {
    items: [
      "DPIIT recognised startup, Startup India, recognition DIPP288684",
      "Registered with StartupTN",
      "Phaarvai Technologies Private Limited, Chennai, Tamil Nadu, India",
    ],
  },
};
