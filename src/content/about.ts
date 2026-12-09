/**
 * About page. Structured the way established product companies present
 * themselves: mission first, the problem, what we build, how we work,
 * the experience behind the company, where we honestly are, our legal
 * identity, and supporters last. There is no funder framing anywhere on
 * this page: no funding categories, no programme-fit language, no asks.
 *
 * Founder experience comes from src/content/credibility.ts and is
 * rendered from there, so the rules in that file apply here too.
 */
export const aboutContent = {
  header: {
    label: "About",
    // The mission, one sentence, stated first.
    mission:
      "Phaarvai makes the real capability of small factories visible and verified, so spare machine capacity can be found and matched to the work that needs it.",
    intro:
      "Phaarvai Technologies Private Limited is a product company based in Chennai, India. This page is who we are, what we build, how we work, and where we honestly are.",
  },

  problem: {
    label: "Why we exist",
    title: "The capacity is there. It is just invisible.",
    paragraphs: [
      "Most small factories are set up for one product cycle. Between orders, their machines stand idle, often with real capability to spare: turning, milling, fabrication, finishing, work the factory has done before, or could do with the machines it already owns.",
      "None of that is visible outside the factory gate. A smaller company that needs work done cannot find who nearby can do it, and directory listings are self-declared, so a buyer cannot rely on them either. The result is idle machines on one side of the gate and unplaced work on the other.",
    ],
  },

  build: {
    label: "What we build",
    title: "Products, not listings",
    intro:
      "Our work sits where manufacturing digitisation, MSME capacity and industrial AI meet: the shop floor, recorded properly. Two products carry it.",
    items: [
      {
        title: "XFactory",
        description:
          "Our lead product. XFactory maps every machine in a factory and what it can actually do, verifies that capability on the ground, keeps the record current, and matches new requirements to the factories that can fulfil them, including work split across nearby units in the same estate or cluster.",
        href: "/projects/xfactory",
        linkLabel: "Open XFactory",
      },
      {
        title: "Viveka",
        description:
          "A voice-first document explainer in English, Tamil and Hindi, and the shared voice and language layer under our products. It is how capability know-how is gathered from the factory floor, by phone and in the language of the floor, and kept current.",
        href: "/#viveka",
        linkLabel: "Viveka on the homepage",
      },
    ],
    portfolio:
      "Behind them sits a small portfolio of supporting projects, each labelled with its honest stage: XPloreit, the computer vision tooling under XFactory's capture pipeline; XEnergy, an energy intelligence idea for foundries, in validation; and VYUHA, a tactical 5G operations layer at concept stage.",
    portfolioLink: { label: "See the projects", href: "/projects" },
  },

  approach: {
    label: "Our approach",
    title: "Verified, not self-declared",
    intro:
      "Nothing appears on XFactory on a factory's say-so. A capability is published only after it has been through every step below. This is the difference between XFactory and a listing site.",
    steps: [
      {
        title: "Guided walkthrough",
        description:
          "A factory team member walks the shop floor with a phone, following guided prompts in their own language through Viveka. Machines and nameplates are filmed as they go.",
      },
      {
        title: "Computer vision",
        description:
          "The footage is analysed to identify machines and read nameplates, and each machine is matched against a curated knowledge base of what that machine can do.",
      },
      {
        title: "Human verification",
        description:
          "A Phaarvai team member checks the draft record against the footage and the factory, and corrects it with the factory before anything goes live.",
      },
      {
        title: "Privacy layer",
        description:
          "Only verified capability and availability are published. No personal data, no production data, no proprietary designs. Each factory agrees what is recorded and what is shared.",
      },
    ],
  },

  whereWeAre: {
    label: "Where we are",
    title: "Young, bootstrapped, and plain about it",
    paragraphs: [
      "Phaarvai is pre-revenue and bootstrapped, funded by its founder rather than outside investors. XFactory is in internal and assisted testing, and we are seeking our first pilots. We would rather state that plainly than dress the stage up.",
      "Our planned pilot ground is the foundry cluster in Coimbatore and the knitting and jobwork units around Tiruppur, in Tamil Nadu, approached through their industry associations first. That is the plan we are preparing. Until a pilot is signed, it is a plan, not a result, and we write about it that way.",
    ],
  },

  governance: {
    label: "Governance and identity",
    title: "The company, on record",
    facts: [
      { label: "Legal name", value: "Phaarvai Technologies Private Limited" },
      { label: "Incorporated", value: "11 March 2026, Registrar of Companies, Chennai" },
      {
        label: "Recognition",
        value: "DPIIT recognised startup (Startup India), recognition DIPP288684. Registered with StartupTN",
      },
      {
        label: "Registered office",
        value: "116, Bhuvaneswari Nagar, Velachery, Chennai, Tamil Nadu 600042, India",
      },
    ],
  },

  partners: {
    label: "Partners and supporters",
    title: "Partners and supporters",
    sentence:
      "Phaarvai is a member of NVIDIA Inception and builds and runs on AWS with AWS Activate support. We also build on Google Cloud and Microsoft Azure; those are platforms we use, and no support or credits are claimed for them.",
  },

  cta: {
    title: "Have capacity to offer, or work to place?",
    description:
      "If you run a factory with machines standing idle, place work with factories, or work with manufacturing clusters, we should talk.",
    primary: { label: "Contact Phaarvai", href: "/contact" },
  },
};
