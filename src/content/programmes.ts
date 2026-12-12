/**
 * Programmes: the funder door. One named initiative, stated with the
 * facts that are true today. No invented beneficiary counts, budgets or
 * outcome estimates: where a figure belongs in a funding conversation,
 * the page invites that conversation with a named contact instead.
 * Geography is Tamil Nadu, so the programme can grow; Coimbatore and
 * Tiruppur are named only as the starting clusters.
 */
export const programmesContent = {
  hero: {
    label: "Programmes · Tamil Nadu",
    title: "Verified Capacity, Tamil Nadu",
    intro:
      "Small factories across Tamil Nadu hold machines that can do more than their current order book asks of them. Between orders that capacity sits idle, invisible outside the factory gate, while buyers who need it cannot find it or qualify it. This programme maps what factories can actually make, verifies it on the ground, and matches spare capacity to the work that needs it. Verified capability records are shared infrastructure for economic inclusion: no small manufacturer can build that trust layer alone, and every factory on it becomes easier to find, qualify and buy from.",
    committeeLine:
      "Phaarvai is verifying the spare capacity of small manufacturers in Tamil Nadu, starting in the Coimbatore foundry and engineering cluster with Tiruppur alongside, so buyers can qualify a supplier on a checked record rather than a self-declared listing.",
  },
  problem: {
    label: "The problem",
    title: "Capacity exists. Proof does not.",
    points: [
      {
        title: "Machines idle between orders",
        description:
          "A factory set up for one product cycle often has machines that can take other work. Between orders they stand still, and the owner watches capacity sit idle while that work is placed far away, or not placed at all.",
      },
      {
        title: "Buyers cannot qualify what they cannot see",
        description:
          "A buyer looking for a small manufacturer today works from self-declared listings and site visits. Nothing in a listing says what a machine can actually do, and a visit to every candidate factory is slow and expensive, so smaller suppliers are passed over.",
      },
      {
        title: "The record is kept in the wrong language",
        description:
          "Factory teams work in Tamil. Systems that ask them to maintain an English profile of their own capability shut out the people who know the machines best, so the record is never made, or never kept current.",
      },
    ],
  },
  whatMoneyBuys: {
    label: "What funding buys",
    title: "A pilot in one state, done properly",
    intro:
      "The pilot runs in Tamil Nadu, starting in the Coimbatore foundry and engineering cluster, with Tiruppur alongside. Our current target is the first 10 manufacturers onboarded and verified by 15 December 2026, each with a complete capability record they have agreed to share. From that base the programme grows cluster by cluster across Tamil Nadu.",
    points: [
      {
        title: "Records checked, shops confirm",
        description:
          "Participating shops choose what to share about their equipment and what they can make. We check the evidence available for each record, using nameplate or other evidence where available to identify a machine, and ask the shop to confirm what it can do. If something is not confirmed, it is not presented as verified. Factory owners approve what is shared.",
      },
      {
        title: "Records kept current, in Tamil first",
        description:
          "Factory teams capture and update their record by phone, in Tamil or English, with Viveka as the voice and language layer. A record that goes stale is marked as in check.",
      },
      {
        title: "Introductions checked first",
        description:
          "When a buyer has a specific job, we check whether a shop can review the request and is available for it before making an introduction. An introduction, a quote and an order are three different things, and we keep them distinct.",
      },
      {
        title: "Privacy held throughout",
        description:
          "Only checked capability is shared, each factory agreeing and approving what is recorded and shared. No personal data, no production data, no proprietary designs.",
      },
    ],
  },
  measures: {
    label: "How we will measure it",
    title: "Pilot measures a funder can check",
    intro:
      "These are pilot measures, not results. They show whether checked records help buyers and shops find each other, and where the matching goes wrong. An introduction, a quote and an order are kept distinct throughout.",
    items: [
      { title: "Complete records checked", description: "Complete records checked and approved by the shop for sharing." },
      { title: "Time to a shop that can quote", description: "Time to find a shop that confirms it can review and quote a specific request." },
      { title: "Matches that were wrong", description: "Requests where the initial match turned out to be wrong, and why." },
    ],
  },
  whyUs: {
    label: "Why Phaarvai",
    title: "Delivery discipline, applied to factories",
    intro:
      "Phaarvai is a young company with an experienced team behind it, bringing experience in programme delivery, data platforms, and building analytics: a $40M+ programme portfolio our team members have led, and building analytics delivered across roughly 100 facilities. We are a DPIIT recognised startup (DIPP288684), a member of NVIDIA Inception, and supported through AWS Activate. That discipline, requirements agreed first, data checked underneath, measures defined before building, is what we are bringing to factory capability.",
  },
  scope: {
    label: "What funding covers",
    title: "The parts no buyer will pay to build alone",
    covers: [
      "Field verification: walking factories, checking machines, and keeping records current.",
      "Tamil-first language access, so factory teams can maintain their own record in their own language and language never shuts an owner out.",
      "Onboarding the factories buyers cannot yet find, whose verified record is what makes matching possible.",
    ],
    doesNotCover: [
      "General company overhead. Funding is scoped to the pilot: verification, capture, record upkeep and matching in Tamil Nadu.",
      "Anything a factory has not agreed to share. The privacy line does not move for a funder, a buyer or us.",
    ],
  },
  ask: {
    label: "The ask",
    title: "Fund the Tamil Nadu pilot",
    body: "We are opening conversations with funders and partners who want to back the pilot scope: verified factory capacity across Tamil Nadu, starting in Coimbatore and Tiruppur, measured on complete records checked and approved for sharing, time to find a shop that confirms it can quote, and matches that turned out wrong. Tell us the shape of support you can offer and we will bring a scoped plan with costs against it.",
    contact: {
      name: "Praveen Ashok",
      role: "Founder and Technical Director",
      email: "praveen@phaarvai.com",
    },
    secondary: { label: "Join the manufacturer pilot", href: "/contact" },
  },
};
