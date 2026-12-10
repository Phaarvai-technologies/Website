/**
 * XPloreit product page (/products/xploreit). XPloreit is the computer
 * vision capture tooling under XFactory: guided walkthrough, machine
 * identification, nameplate reading, draft capability record. Live
 * build stage: no accuracy claims beyond what the demo shows on
 * sample data.
 */
export const xploreitContent = {
  hero: {
    label: "XPloreit by Phaarvai",
    headline: "Walk the floor. XPloreit reads the machines.",
    subheadline:
      "XPloreit turns a guided phone video walkthrough into a structured draft of what a factory can do: machines identified, nameplates read, capability drafted for human verification. It is the capture engine under XFactory's verified record.",
    ctaPrimary: { label: "Try the demo sandbox", href: "/products/xploreit/demo" },
    ctaSecondary: { label: "See XFactory", href: "/products/xfactory" },
    note: "Guided capture in the team's own language, through Viveka.",
  },
  problem: {
    label: "The problem",
    title: "Capability lives on the shop floor, not in a spreadsheet",
    intro:
      "Ask a factory what it can make and the honest answer is spread across machines, nameplates, job cards and the memory of the people who run them. Turning that into a record a buyer can trust has always meant slow, expensive manual surveys.",
    points: [
      {
        title: "Surveys do not scale",
        description:
          "Sending engineers to catalogue every machine in every unit of a cluster is slow and costly, and the record is stale the moment the floor changes.",
      },
      {
        title: "Self-declared data does not convince",
        description:
          "Forms filled in by the factory itself carry no evidence. Buyers discount them, and the best capacity stays invisible.",
      },
      {
        title: "The evidence is already there",
        description:
          "Every machine carries its identity on its nameplate and its capability in its form. What has been missing is a way to read that evidence at cluster scale.",
      },
    ],
  },
  howItWorks: {
    label: "The product",
    title: "From walkthrough to draft record",
    intro:
      "XPloreit combines guided capture, computer vision and a curated machine capability knowledge base. The output is a draft record that a person then verifies before anything is published.",
    points: [
      {
        title: "Guided walkthrough",
        description:
          "A factory team member walks the floor with a phone, prompted in their own language: where to stand, what to film, when to pause on a nameplate.",
      },
      {
        title: "Machine identification",
        description:
          "Computer vision localises equipment in the footage and identifies machine types, so the record starts from what is actually on the floor.",
      },
      {
        title: "Nameplate reading",
        description:
          "Make, model and specification details are read from nameplates and matched against a curated knowledge base of what that machine can do.",
      },
      {
        title: "Draft, then verify",
        description:
          "XPloreit assembles the draft capability record with its evidence attached. A Phaarvai team member checks it against the footage and with the factory before it goes live in XFactory.",
      },
    ],
  },
  demo: {
    label: "Demo sandbox",
    title: "See a walkthrough become a record",
    intro:
      "The sandbox walks through sample footage frames with sample data: machines detected, a nameplate read, and the draft capability record assembled step by step, with the verification status of every field shown.",
    cta: { label: "Open the XPloreit sandbox", href: "/products/xploreit/demo" },
  },
  whoItIsFor: {
    label: "Who it is for",
    title: "For clusters that want their capability seen",
    intro:
      "XPloreit is how an industrial estate or cluster builds the verified capability record that XFactory matches against, without a manual survey of every unit.",
    audiences: [
      {
        title: "Factories joining XFactory",
        description:
          "Capture is a guided walkthrough on a phone the team already has, in their own language, with our team verifying the draft before anything is published.",
      },
      {
        title: "Industry associations and clusters",
        description:
          "A repeatable way to map the real capability of member units, estate by estate, so the cluster can present itself to buyers with evidence.",
      },
      {
        title: "Institutions mapping industrial capacity",
        description:
          "The same capture pipeline can survey capability for programmes that need to know what a region can actually make, grounded in machine-level evidence.",
      },
    ],
  },
  faq: {
    label: "Questions",
    title: "XPloreit, plainly",
    items: [
      {
        question: "Does XPloreit publish what it detects automatically?",
        answer:
          "No. XPloreit produces a draft record with evidence attached. A person checks the draft against the footage and with the factory, and only the checked record is published in XFactory.",
      },
      {
        question: "What does the factory team need?",
        answer:
          "A phone with a camera. The walkthrough is guided by voice prompts in the team's own language through Viveka, including when to pause so a nameplate can be read.",
      },
      {
        question: "How does XPloreit relate to XFactory?",
        answer:
          "XPloreit is the capture engine; XFactory is the verified record and matching product built on it. XPloreit reads the floor, XFactory publishes what was checked and matches it to work.",
      },
      {
        question: "What stage is XPloreit at?",
        answer:
          "XPloreit is in live build, developed against real walkthrough footage and a growing machine capability knowledge base. The sandbox shows the flow on sample data.",
      },
    ],
  },
  finalCta: {
    title: "Map your cluster's real capability",
    description:
      "If you run a factory, an association or a programme that needs machine-level evidence of what a cluster can make, we would like to hear from you.",
    primary: { label: "Start a conversation", href: "/contact" },
    secondary: { label: "Try the demo sandbox", href: "/products/xploreit/demo" },
  },
};
