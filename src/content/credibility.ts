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
      "Founder Praveen Ashok Kumar brings 14+ years in technology and programme delivery, a master's from New York University, PMP certification and co-authored peer-reviewed research. What carries into Phaarvai:",
    areas: [
      {
        title: "Requirements and delivery planning",
        description:
          "What a system must do, in what order, agreed before building starts.",
      },
      {
        title: "Partner and stakeholder coordination",
        description:
          "Many organisations, one plan, one set of measures.",
      },
      {
        title: "Data quality and evaluation",
        description:
          "Measures defined first, data checked underneath, results judged honestly.",
      },
      {
        title: "Readiness for operational use",
        description:
          "From first deployment to something operators can rely on, every day.",
      },
    ],
    note: "That discipline runs through everything Phaarvai ships.",
  },
  partners: {
    label: "Partners & supporters",
    items: [
      {
        name: "NVIDIA Inception",
        logo: "/logos/nvidia.svg",
        detail: "Member, active. Programme support and training credits for AI startups.",
      },
      {
        name: "AWS Activate",
        logo: "/logos/amazonwebservices.svg",
        detail: "Programme support, including cloud credits. Phaarvai builds and runs on AWS.",
      },
    ],
    platformsLine: "We also build on Google Cloud and Microsoft Azure.",
  },
  registrations: {
    items: [
      "DPIIT recognised startup, Startup India, recognition DIPP288684",
      "Registered with StartupTN",
      "Phaarvai Technologies Private Limited, Chennai, Tamil Nadu, India",
    ],
  },
};
