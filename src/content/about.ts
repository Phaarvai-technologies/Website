/**
 * About page. Structured the way established product companies present
 * themselves: vision and mission first, who we are, the problem, what
 * we build, capabilities, how we work, values, the team, the
 * experience behind the company, where we honestly are, governance
 * and legal identity, and partners last. No funder framing anywhere:
 * no funding categories, no programme-fit language, no asks.
 *
 * Founder experience comes from src/content/credibility.ts and the
 * team from src/content/team.ts, rendered from there, so the rules in
 * those files apply here too.
 */
export const aboutContent = {
  header: {
    label: "About Phaarvai",
    mission:
      "AI for good, built for the real world: products for the infrastructure, industry and communities that large systems overlook.",
    intro:
      "Phaarvai Technologies Private Limited is a product company building from India, with leadership in the United States. This page is who we are, what we believe, what we build, and where we honestly are.",
  },

  visionMission: {
    label: "Vision and mission",
    vision: {
      title: "Our vision",
      body: "A world where small factories, public systems and everyday citizens are as visible, capable and well served by technology as the largest organisations: where capacity is not wasted for want of being seen, and no one is shut out by language, scale or geography.",
    },
    mission: {
      title: "Our mission",
      body: "To build applied AI products that work in the field, not just in a deck: verified factory capability and spare capacity matching through XFactory, documents explained in people's own language through Viveka, and intelligent infrastructure, energy and city systems designed with the people who run them.",
    },
  },

  whoWeAre: {
    label: "Who we are",
    title: "Applied AI, systems engineering, deployment discipline",
    paragraphs: [
      "Phaarvai is an applied AI and intelligent infrastructure company. We design, build and operate AI systems, data platforms and operational technology for industry, institutions and communities, with a bias for places where the work is physical and the users are close to it: the factory floor, the building plant room, the citizen service counter.",
      "Our roots are in systems engineering and programme delivery: defining requirements before building, coordinating partners around one plan, checking data quality underneath every claim, and taking systems from prototype to operational use. That discipline, learned over 50+ years of combined team experience, is now pointed at products of our own.",
      "We are founder-funded and building for the long term from India and the United States, for Tamil Nadu's industrial clusters first and for similar overlooked systems everywhere after that.",
    ],
  },

  problem: {
    label: "Why we exist",
    title: "The capacity is there. It is just invisible.",
    paragraphs: [
      "Most small factories are set up for one product cycle. Between orders, their machines stand idle, often with real capability to spare: turning, milling, fabrication, finishing, work the factory has done before, or could do with the machines it already owns.",
      "None of that is visible outside the factory gate. A smaller company that needs work done cannot find who nearby can do it, and directory listings are self-declared, so a buyer cannot rely on them either. The result is idle machines on one side of the gate and unplaced work on the other.",
      "The same pattern repeats beyond manufacturing: buildings wasting energy nobody measures, citizens holding documents they cannot read, public systems running on data nobody trusts. Large systems are designed for large organisations. Phaarvai builds for everyone they pass by.",
    ],
  },

  build: {
    label: "What we build",
    title: "Products, not listings",
    intro:
      "Our work sits where manufacturing digitisation, MSME capacity, intelligent infrastructure and language access meet. Three products carry it today, with a portfolio of earlier projects behind them.",
    items: [
      {
        title: "XFactory",
        description:
          "Our lead product. XFactory maps every machine in a factory and what it can actually do, verifies that capability on the ground, keeps the record current, and matches new requirements to the factories that can fulfil them, including work split across nearby units in the same estate or cluster.",
        href: "/products/xfactory",
        linkLabel: "Explore XFactory",
      },
      {
        title: "Viveka",
        description:
          "A voice-first document explainer in English, Tamil and Hindi, and the shared voice and language layer under our products. It is how capability know-how is gathered from the factory floor, by phone and in the language of the floor, and kept current.",
        href: "/products/viveka",
        linkLabel: "Explore Viveka",
      },
      {
        title: "VYUHA",
        description:
          "A concept-stage operations layer for tactical private 5G: site planning, guided commissioning, a fused operating picture, energy and cyber monitoring, and a proof log, as software on partner radio and air-gapped hardware.",
        href: "/products/vyuha",
        linkLabel: "Explore VYUHA",
      },
    ],
    portfolio:
      "Behind them sits XPloreit, the computer vision tooling under XFactory's capture pipeline; XEnergy, an energy intelligence idea for foundries in validation; and earlier prototypes we have brought back onto the site with sample-data sandboxes: AIMan Knowledge Commons, AI Energy Demand Analytics, Government Services AI and the Resilience Resource Optimizer. Each carries its honest stage.",
    portfolioLink: { label: "See all products and projects", href: "/projects" },
  },

  capabilities: {
    label: "Capabilities and domains",
    title: "Where our depth sits",
    intro:
      "Six capability areas, grounded in programmes our team members have led and products Phaarvai is now building.",
    items: [
      {
        title: "Smart infrastructure and digital twins",
        description:
          "One live operating picture per site: sensors, building systems and staff inputs together, so operators can see, decide and act.",
      },
      {
        title: "Energy intelligence",
        description:
          "Find where energy is wasted, rank the savings, and flag faults by facility as they happen, with the working shown.",
      },
      {
        title: "Industrial AI",
        description:
          "Verified factory capability, computer vision capture and spare capacity matching across estates and clusters.",
      },
      {
        title: "AI for cities and communities",
        description:
          "City service platforms, traffic and weather AI, and resilience planning designed with the people who run public systems.",
      },
      {
        title: "Voice and language access",
        description:
          "Documents and systems explained out loud, in plain words, in English, Tamil and Hindi.",
      },
      {
        title: "Data platforms and decision dashboards",
        description:
          "The data plumbing first, the dashboard second, the decision always in view: KPIs defined before building.",
      },
    ],
  },

  approach: {
    label: "Our approach",
    title: "Verified, not self-declared",
    intro:
      "Nothing appears on XFactory on a factory's say-so. A capability is published only after it has been through every step below. This is the difference between XFactory and a listing site, and the same discipline runs through everything we build.",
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

  values: {
    label: "Our values",
    title: "Principles before products",
    items: [
      {
        title: "Verified, not self-declared",
        description:
          "If we have not checked it, we mark it as in check or we do not show it. Small and verified beats large and claimed.",
      },
      {
        title: "Privacy by design",
        description:
          "The people we work with agree what is recorded and what is shared, before anything is published.",
      },
      {
        title: "Built with the people who will use it",
        description:
          "Factory owners, facility teams and citizens, in their own language, on the phones they already carry. If it does not work standing on a shop floor, it does not ship.",
      },
      {
        title: "Honest stages",
        description:
          "Lead product, live build, prototype, concept: every project on this site carries its real stage, so partners know exactly what they are looking at.",
      },
    ],
  },

  team: {
    label: "Our team",
    title: "Small team, senior judgement",
    intro:
      "Eight people across leadership, architecture, security, design and build, in India and the United States. Meet them properly on the team page.",
    link: { label: "Meet the team", href: "/team" },
  },

  whereWeAre: {
    label: "Where we are",
    title: "India and the United States",
    paragraphs: [
      "Phaarvai is a founder-funded product company, engineering in Chennai and leadership in the United States, building for the long term. XFactory is our lead product, in active development and pilot preparation.",
      "Our pilot ground is the foundry cluster in Coimbatore and the knitting and jobwork units around Tiruppur, in Tamil Nadu, approached through their industry associations first. That is where our first pilots will run.",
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
