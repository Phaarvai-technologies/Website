export const homeContent = {
  hero: {
    label: "XFactory by Phaarvai",
    headline: "Factory capacity, verified and matched",
    subheadline:
      "XFactory maps what factories can actually make, checks it on the ground, and matches new work to spare machine capacity that is invisible today.",
    ctaPrimary: { label: "Start a pilot conversation", href: "/contact" },
    ctaSecondary: { label: "See how verification works", href: "#verification" },
    note: "Every capability we publish is checked by our team first. Nothing is self-declared.",
  },
  problem: {
    label: "The problem",
    title: "Spare capacity exists. Nobody can see it.",
    intro:
      "Most factories are set up for one product cycle. Between orders, their machines sit idle, and the work those machines could take goes elsewhere or is never placed at all.",
    points: [
      {
        title: "Capacity is invisible",
        description:
          "A factory's real capabilities are known inside its own gate and almost nowhere else. Smaller companies that need machining, fabrication or finishing cannot find who can do the work nearby.",
      },
      {
        title: "Listings cannot be trusted",
        description:
          "Directory listings are self-declared. A buyer cannot tell from a listing whether a machine exists, what it can hold, or whether it is free this month.",
      },
      {
        title: "Idle machines earn nothing",
        description:
          "While that capacity stays invisible, machines stand idle between orders and factories miss work they are already equipped to do.",
      },
    ],
  },
  xfactory: {
    label: "Product",
    title: "XFactory: the verified capability record",
    intro:
      "XFactory builds a verified record of every machine in a factory: what it is, what it can make, and when it has spare capacity. Buyers search the record, not a directory of claims.",
    points: [
      {
        title: "Mapped",
        description:
          "Every machine in a participating factory is recorded, with the work it can actually do, gathered on a guided walkthrough of the shop floor.",
      },
      {
        title: "Verified",
        description:
          "Computer vision reads machines and nameplates from the walkthrough, and our team checks the record in person before anything is published.",
      },
      {
        title: "Matched",
        description:
          "A new requirement is matched against verified capability and availability, including work split across nearby units in the same estate or cluster.",
      },
      {
        title: "Kept current",
        description:
          "Records are revisited and re-checked, so what a buyer sees reflects what the factory can do now, not what it could do a year ago.",
      },
    ],
    cta: { label: "Open XFactory", href: "/projects/xfactory" },
  },
  viveka: {
    label: "Also from Phaarvai",
    title: "Viveka: documents explained in your language",
    description:
      "Viveka is a voice-first document explainer in English, Tamil and Hindi. A person photographs a document, asks about it out loud, and hears a plain explanation of what it says and what it asks of them. It is the shared voice and language layer under Phaarvai's products, and it is how factory teams update their XFactory records by phone, in the language they work in.",
    points: ["English, Tamil and Hindi", "Voice first, built for phones", "Plain explanations, not summaries full of jargon"],
  },
  verification: {
    label: "How verification works",
    title: "Verified on the ground, not self-declared",
    intro:
      "A capability appears on XFactory only after it has been through all four steps. This is the difference between XFactory and a listing site.",
    steps: [
      {
        title: "Guided walkthrough",
        description:
          "A factory team member walks the shop floor with a phone, following guided prompts in their own language through Viveka. Machines and nameplates are filmed as they go.",
      },
      {
        title: "Computer vision",
        description:
          "The walkthrough footage is analysed to identify machines and read nameplates, and each machine is matched against a curated knowledge base of what that machine can do.",
      },
      {
        title: "Human verification",
        description:
          "A Phaarvai team member checks the record against the footage and the factory, and corrects it with the factory before it goes live. Unverified machines stay marked as in check.",
      },
      {
        title: "Privacy layer",
        description:
          "Only verified capability and availability are published. No personal data, no production data, no proprietary designs. Each factory agrees what is recorded and what is shared.",
      },
    ],
  },
  pilot: {
    label: "Work with us",
    title: "Pilots: one estate, one cluster, done properly",
    intro:
      "Phaarvai is a young company and XFactory is at pilot stage. We would rather show you exactly what a pilot involves than make claims we cannot back up yet.",
    points: [
      {
        title: "What a pilot covers",
        description:
          "One industrial estate or cluster. We map and verify the machines of participating factories, publish their agreed capability records, and run live matching for requirements that come in during the pilot.",
      },
      {
        title: "What we need from you",
        description:
          "Factories willing to do one guided walkthrough each and to check their own records. Buyers or anchor organisations bring real requirements for us to match against.",
      },
      {
        title: "What you get",
        description:
          "A verified capability record for every participating factory, a view of the estate's combined capacity, and matched introductions where verified capability fits a requirement.",
      },
      {
        title: "What we will not claim",
        description:
          "We do not promise orders, volumes or savings. Matching depends on real requirements arriving, and we will report honestly on what the pilot finds.",
      },
    ],
    cta: { label: "Talk to us about a pilot", href: "/contact" },
  },
  faq: {
    label: "Questions",
    title: "Frequently asked questions",
    items: [
      {
        question: "How is XFactory different from a directory like IndiaMART?",
        answer:
          "Directories publish what a factory says about itself. XFactory publishes only what our team has checked on the ground: the machine, what it can do, and whether it has capacity. If we have not verified it, it is marked as in check or not shown.",
      },
      {
        question: "What does a factory have to do to join?",
        answer:
          "One guided walkthrough with a phone, then a short check of the draft record with our team. The factory agrees what is published before anything goes live, and can ask for changes or removal.",
      },
      {
        question: "What information about a factory becomes public?",
        answer:
          "Verified capability and availability only: machine types, the work they can take, and spare capacity. Personal data, production data, customer details and proprietary designs are never published.",
      },
      {
        question: "How does matching work?",
        answer:
          "A requirement is compared with the verified capability graph for an estate or cluster. Where one factory cannot cover the whole job, the match can be split across nearby units. Every match is against verified records, not listings.",
      },
      {
        question: "What is Viveka?",
        answer:
          "Viveka explains documents out loud in English, Tamil and Hindi. It is a Phaarvai product in its own right, and it is also the voice layer factory teams use to capture and update XFactory records by phone.",
      },
      {
        question: "What does a pilot cost?",
        answer:
          "Pilot scope is agreed individually, depending on the size of the estate and the number of factories. Talk to us about what you have in mind and we will put a clear scope and price in writing before anything starts.",
      },
      {
        question: "Who is Phaarvai?",
        answer:
          "Phaarvai Technologies Private Limited is a product company building XFactory and Viveka. Our services work for institutions is described separately on the Services page, so this site stays clear about what is a product and what is a service.",
      },
    ],
  },
  finalCta: {
    title: "Have capacity to offer, or work to place?",
    description:
      "If you run a factory with machines standing idle, or you place work with factories and cannot see who can take it, we should talk.",
    primary: { label: "Start a pilot conversation", href: "/contact" },
    secondary: { label: "For funders and partners", href: "/funders" },
  },
};
