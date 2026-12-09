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
      "Phaarvai is a young company. The judgement behind it is not new. Before founding Phaarvai, our founder personally led work in:",
    areas: [
      {
        title: "Large-scale wireless testbeds",
        description:
          "Shared research infrastructure for wireless experimentation: getting external researchers onto live testbeds, measuring usage, and feeding results back into the programme.",
      },
      {
        title: "Smart city and community platforms",
        description:
          "City service and performance dashboards, and the evaluation and reporting of smart community pilots, so the next city could learn from the last one.",
      },
      {
        title: "Public safety technology",
        description:
          "Data and analytics support for public safety agencies, including common operating picture and coordination dashboards for emergency operations.",
      },
      {
        title: "Applied AI and digital infrastructure",
        description:
          "Data fusion for infrastructure condition monitoring, programme monitoring dashboards for funders, and digital infrastructure programmes that had to work in the field, not just in a deck.",
      },
    ],
    note: "That work was done in earlier roles. Its code, intellectual property and results belong to those programmes, not to Phaarvai. What carries into Phaarvai is the experience of designing, building and running systems like these, and knowing what it takes for them to survive contact with the real world.",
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
        detail: "US$10,000 in credits approved. Phaarvai builds and runs on AWS.",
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
