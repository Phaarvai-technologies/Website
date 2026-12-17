/**
 * XFactory product page (/products/xfactory). This is the marketing page
 * for the product; the working app itself lives under /projects/xfactory
 * and is not touched by this content.
 *
 * Honesty rules: XFactory is at pilot stage, Phaarvai is pre-revenue, and
 * no pilot is signed yet. No price, no invented metrics, no testimonials,
 * no claims of orders or savings.
 */
export const xfactoryContent = {
  hero: {
    label: "XFactory by Phaarvai",
    headline: "Factory capacity, verified and matched",
    subheadline:
      "XFactory maps what factories can actually make, checks it on the ground, and matches new work to spare machine capacity that is invisible today.",
    ctaPrimary: { label: "Open the XFactory app", href: "/projects/xfactory" },
    ctaSecondary: { label: "Join the manufacturer pilot", href: "/contact?intent=manufacturer" },
    appLink: { label: "Open the XFactory app", href: "/projects/xfactory" },
    note: "Every capability we publish is checked by our team first. Nothing is self-declared.",
    graphCaption:
      "A capability graph: machines on the left, a new requirement on the right, matched only where capability is verified.",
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
  howItWorks: {
    label: "The product",
    title: "XFactory: the verified capability record",
    intro:
      "XFactory builds a checked record of what a participating shop can make: machines identified from nameplate or other evidence where available, capability confirmed by the shop, and availability checked for each specific request. Buyers search the record, not a directory of claims.",
    points: [
      {
        title: "Mapped",
        description:
          "A participating shop chooses what to share about its equipment and what it can make, gathered on a guided walkthrough of the shop floor. Factory owners approve what is shared.",
      },
      {
        title: "Verified",
        description:
          "Computer vision reads machines and nameplates from the walkthrough where available, and our team checks the evidence for each record and asks the shop to confirm what it can do. If something is not confirmed, it is not presented as verified.",
      },
      {
        title: "Matched",
        description:
          "When a buyer has a specific job, we check whether a shop can review the request and is available for it before making an introduction.",
      },
      {
        title: "Dated and reconfirmed",
        description:
          "Availability carries the date it was last confirmed, and is reconfirmed with the factory before any introduction is made.",
      },
    ],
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
  verificationScope: {
    label: "The standard",
    title: "What verified means, exactly",
    intro:
      "We check machine identity and recorded specifications against the available evidence, confirm stated capabilities with the factory, and display the check method and date. We reconfirm availability with the factory before making an introduction.",
    rows: [
      { field: "Machine identity", status: "Checked, with the method and date shown" },
      { field: "Recorded specifications", status: "Checked against the manufacturer's published source" },
      { field: "Manufacturing capability", status: "Confirmed with the factory" },
      { field: "Availability", status: "Last confirmed date shown, reconfirmed before an introduction" },
      { field: "Anything uncertain", status: "Marked unconfirmed, never presented as checked" },
    ],
  },
  whoItIsFor: {
    label: "Who it is for",
    title: "Both sides of the factory gate",
    intro:
      "XFactory exists because the two sides of this problem cannot currently find each other. It is built for both.",
    audiences: [
      {
        title: "Factory owners with idle machines",
        description:
          "You run a small factory and your machines stand idle between orders. XFactory records what your machines can actually do, checks it with you, and puts your verified spare capacity in front of buyers looking for exactly that work. You agree what is published, and you can change it or take it down.",
        points: [
          "One guided walkthrough with a phone to get started",
          "Your record checked with you before anything goes live",
          "Only capability and availability published, never your production data or designs",
        ],
      },
      {
        title: "Buyers and visionaries who need capacity",
        description:
          "You design products, run a brand, or place work with factories, and you cannot see who nearby can take it. XFactory lets you search verified capability and real availability across an estate or cluster, and match a requirement to the factories that can fulfil it, including work split across nearby units.",
        points: [
          "Search a verified record, not self-declared listings",
          "Availability checked for your specific request, not last year's brochure",
          "Match whole jobs, or split them across nearby units",
        ],
      },
    ],
  },
  pilot: {
    label: "Work with us",
    title: "Pilots: one estate, one cluster, done properly",
    intro:
      "A pilot runs in one industrial estate or cluster, done properly: participating shops choose what to share, records are checked and approved for sharing, and buyer requests are checked against shops that confirm they can review them.",
    points: [
      {
        title: "What a pilot covers",
        description:
          "One industrial estate or cluster. We document what participating shops can make, check the evidence available, publish only the records each shop approves, and check availability per request before introductions.",
      },
      {
        title: "What we need from you",
        description:
          "Factories willing to do one guided walkthrough each and to check their own records. Buyers or anchor organisations bring real requirements for us to match against.",
      },
      {
        title: "What you get",
        description:
          "A checked capability record for each participating shop, a view of the estate's combined capacity, and introductions where a shop confirms it can review the request and is available.",
      },
      {
        title: "How a pilot proves itself",
        description:
          "Matching depends on real requirements arriving, and we report honestly on what the pilot finds, in numbers the estate can check.",
      },
    ],
    cta: { label: "Talk to us about a pilot", href: "/contact?intent=manufacturer" },
  },
  faq: {
    label: "Questions",
    title: "Frequently asked questions",
    items: [
      {
        question: "How is XFactory different from a directory like IndiaMART?",
        answer:
          "Directories publish what a factory says about itself. XFactory records the evidence, the checking method and the confirmation date behind each capability field, so a buyer can see what was checked and when. If we have not checked it, it is marked as in check or not shown.",
      },
      {
        question: "What does a factory have to do to join?",
        answer:
          "One guided walkthrough with a phone, then a short check of the draft record with our team. The factory agrees what is published before anything goes live, and can ask for changes or removal.",
      },
      {
        question: "What information about a factory becomes public?",
        answer:
          "Checked capability only, as approved by the factory: machine types and the work they can take. Availability is checked per specific request. Personal data, production data, customer details and proprietary designs are never published.",
      },
      {
        question: "How does matching work?",
        answer:
          "A requirement is compared with checked capability records. We then check whether a shop can review the request and is available for it before making an introduction. An introduction, a quote and an order are kept distinct.",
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
  invite: {
    label: "Join the pilot",
    title: "Manufacturers: join the pilot. Buyers: tell us what you need made.",
    intro:
      "We’re inviting small manufacturers across India to join the XFactory pilot. Joining is opt-in. There is no separate invitation page to find: start here, or open the app.",
    paths: [
      {
        title: "Join the manufacturer pilot",
        description:
          "You choose what to share about your equipment and what your shop can make. We check the evidence available for your record, you confirm what you can do, and you approve what is published. Nothing goes live without your agreement, and you can ask for changes or removal.",
        link: { label: "Join the manufacturer pilot", href: "/contact?intent=manufacturer" },
      },
      {
        title: "Tell us what you need made",
        description:
          "Share the job you need done. We check whether a shop can review your request and is available for it before making an introduction. An introduction, a quote and an order are kept distinct.",
        link: { label: "Tell us what you need made", href: "/contact?intent=buyer" },
      },
    ],
    appCta: { label: "Open the XFactory app", href: "/projects/xfactory" },
  },
  finalCta: {
    title: "Have capacity to offer, or work to place?",
    description:
      "If you run a factory with machines standing idle, or you place work with factories and cannot see who can take it, we should talk.",
    primary: { label: "Open the XFactory app", href: "/projects/xfactory" },
    secondary: { label: "Join the manufacturer pilot", href: "/contact?intent=manufacturer" },
  },
};
