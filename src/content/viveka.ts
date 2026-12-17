/**
 * Viveka product page (/products/viveka). Viveka is the shared voice and
 * language layer under Phaarvai's products, and a document explainer in
 * its own right. Product stage: no invented usage metrics, no claims
 * of deployment at scale.
 */
export const vivekaContent = {
  hero: {
    label: "Viveka by Phaarvai",
    headline: "Documents explained, in your language",
    subheadline:
      "Viveka reads a document and explains it out loud in plain English, Tamil or Hindi: what it says, what it asks of you, and what happens next. No forms left half-understood, no office visits just to ask what a letter means.",
    ctaPrimary: { label: "See it in action", href: "/projects/viveka" },
    ctaSecondary: { label: "Talk to us", href: "/contact" },
    note: "Voice-first, built for the phones people already carry.",
  },
  problem: {
    label: "The problem",
    title: "The document arrives. The understanding does not.",
    intro:
      "Bills, notices, land records, factory paperwork: the systems people depend on communicate in dense official language, often not their own. The cost of misunderstanding is real money, missed deadlines and lost entitlements.",
    points: [
      {
        title: "Official language, human stakes",
        description:
          "A single missed clause in a notice or a bill can mean a penalty, a disconnection or a forfeited claim. The people most affected are the least served by the language it is written in.",
      },
      {
        title: "Help is far away",
        description:
          "Understanding a document today means finding someone who can read it, travelling to an office, or paying an intermediary. That help is slow, uneven and sometimes exploitative.",
      },
      {
        title: "Reading is not the only barrier",
        description:
          "Even fluent readers struggle with bureaucratic text. What people need is not a translation, word for word, but an explanation: what matters, what to do, by when.",
      },
    ],
  },
  howItWorks: {
    label: "The product",
    title: "Point, listen, act",
    intro:
      "Viveka turns a document into a conversation. The same voice layer also powers how factory teams capture and update XFactory records by phone, in their own language.",
    points: [
      {
        title: "Capture",
        description:
          "Photograph the document with a phone. Viveka reads the text, the tables and the fine print, in the script it was issued in.",
      },
      {
        title: "Explain",
        description:
          "The explanation is spoken in plain language: what this document is, the amounts and dates that matter, and anything unusual that deserves a second look.",
      },
      {
        title: "Answer",
        description:
          "Ask follow-up questions by voice, in your language, and get answers grounded in what the document actually says, with the relevant line shown.",
      },
      {
        title: "Act",
        description:
          "Deadlines, amounts due and next steps are summarised as a short checklist, so the document ends in action rather than anxiety.",
      },
    ],
  },
  demo: {
    label: "Product tour",
    title: "See Viveka work on sample documents",
    intro:
      "The sandbox runs on sample documents with sample data: an electricity bill, a land record and a factory notice, each explained in English, Tamil and Hindi. Sign in with the demo account and explore how an explanation is structured.",
    cta: { label: "Open the Viveka sandbox", href: "/projects/viveka" },
  },
  whoItIsFor: {
    label: "Who it is for",
    title: "Built for the people documents overlook",
    intro:
      "Viveka serves the citizen holding a notice they cannot parse, the factory owner reading a compliance letter, and the field team that needs records captured by voice instead of typed forms.",
    audiences: [
      {
        title: "Citizens and households",
        description:
          "Bills, notices, certificates and entitlements explained in the language spoken at home, with the action and the deadline made plain.",
      },
      {
        title: "Factories and small businesses",
        description:
          "Compliance letters, inspection reports and buyer documents understood quickly, and shop-floor records captured by voice through the same layer.",
      },
      {
        title: "Institutions that serve them",
        description:
          "A voice and language layer that can sit inside a public service or an industrial platform, so the explanation reaches people where they are.",
      },
    ],
  },
  faq: {
    label: "Questions",
    title: "Viveka, plainly",
    items: [
      {
        question: "Which languages does Viveka speak?",
        answer:
          "English, Tamil and Hindi today, by design: the languages of the communities and factory clusters Phaarvai works with first. The architecture is built to add languages as deployments need them.",
      },
      {
        question: "Is Viveka a translation tool?",
        answer:
          "No. Translation converts words; Viveka explains meaning. It tells you what the document is, what it asks of you, the dates and amounts that matter, and what to do next, and it answers questions about it.",
      },
      {
        question: "How does Viveka relate to XFactory?",
        answer:
          "Viveka is the shared voice and language layer under Phaarvai's products. In XFactory, it guides factory teams through the phone walkthrough in their own language and lets them update records by voice.",
      },
      {
        question: "What stage is Viveka at?",
        answer:
          "Viveka explains documents out loud in plain language. The product tour shows the explanation experience on sample documents; production deployments are shaped with the institutions and clusters we work with.",
      },
    ],
  },
  finalCta: {
    title: "Bring Viveka to your documents",
    description:
      "If your institution, factory or programme sends documents people struggle to act on, we would like to hear from you.",
    primary: { label: "Start a conversation", href: "/contact" },
    secondary: { label: "See it in action", href: "/projects/viveka" },
  },
};
