/**
 * About page, kept short: vision and mission, who we are, what we
 * build, capabilities, approach, values, team, experience, where we
 * are, governance, partners last. No funder framing, no asks.
 */
export const aboutContent = {
  header: {
    label: "About Phaarvai",
    mission: "AI for good, built for the real world.",
    intro:
      "A product company building from India, with leadership in the United States, for the infrastructure, industry and communities large systems overlook.",
  },

  visionMission: {
    label: "Vision and mission",
    vision: {
      title: "Our vision",
      body: "Small factories, public systems and everyday citizens as visible and well served by technology as the largest organisations.",
    },
    mission: {
      title: "Our mission",
      body: "Build applied AI that works in the field: verified factory capacity, documents in people's own language, and intelligent infrastructure designed with the people who run it.",
    },
  },

  whoWeAre: {
    label: "Who we are",
    title: "Applied AI, built for deployment",
    paragraphs: [
      "We design and build AI systems, data platforms and operational technology where the work is physical: the factory floor, the plant room, the service counter.",
      "Our roots are systems engineering and programme delivery. Our team brings experience in programme delivery, data platforms, and building analytics, and that discipline now goes into products of our own.",
    ],
  },

  problem: {
    label: "Why we exist",
    title: "The capacity is there. It is just invisible.",
    paragraphs: [
      "Small factories sit idle between orders while buyers cannot find who nearby can do the work. Listings are self-declared, so nobody can rely on them.",
      "The same pattern holds for wasted energy, unread documents and untrusted data. Large systems serve large organisations. We build for everyone they pass by.",
    ],
  },

  build: {
    label: "What we build",
    title: "Products, not listings",
    intro: "Three products carry the work today, with earlier projects behind them.",
    items: [
      {
        title: "XFactory",
        description:
          "Our lead product. Every machine mapped, capability verified on the ground, spare capacity matched to work that needs it.",
        href: "/products/xfactory",
        linkLabel: "Explore XFactory",
      },
      {
        title: "Viveka",
        description:
          "Documents explained out loud in English, Tamil and Hindi. Also how factory teams update records by phone.",
        href: "/products/viveka",
        linkLabel: "Explore Viveka",
      },
      {
        title: "VYUHA",
        description:
          "Concept operations layer for tactical private 5G: planning, commissioning, one operating picture, proof log.",
        href: "/products/vyuha",
        linkLabel: "Explore VYUHA",
      },
    ],
    portfolio:
      "Also on the site, each at its honest stage: XPloreit, XEnergy, AIMan Knowledge Commons, AI Energy Demand Analytics, Government Services AI and the Resilience Resource Optimizer, most with a sample-data sandbox.",
    portfolioLink: { label: "See all products and projects", href: "/projects" },
  },

  capabilities: {
    label: "Capabilities",
    title: "Where our depth sits",
    intro: "Six areas, grounded in programmes our team has led and products we are building.",
    items: [
      { title: "Smart infrastructure and digital twins", description: "One live operating picture per site." },
      { title: "Energy intelligence", description: "Waste found, savings ranked, faults flagged." },
      { title: "Industrial AI", description: "Verified capability and spare capacity matching." },
      { title: "AI for cities and communities", description: "City services, traffic and weather AI, resilience planning." },
      { title: "Voice and language access", description: "Systems explained in English, Tamil and Hindi." },
      { title: "Data platforms and dashboards", description: "Data plumbing first, decision always in view." },
    ],
  },

  approach: {
    label: "Our approach",
    title: "Verified, not self-declared",
    intro: "Nothing is published on anyone's say-so. Four steps, every time:",
    steps: [
      { title: "Guided walkthrough", description: "The factory films its floor by phone, prompted in its own language." },
      { title: "Computer vision", description: "Machines identified, nameplates read, capability drafted." },
      { title: "Human verification", description: "Our team checks the record with the factory before it goes live." },
      { title: "Privacy layer", description: "Only verified capability and availability are shared, by agreement." },
    ],
  },

  values: {
    label: "Our values",
    title: "Principles before products",
    items: [
      { title: "Verified, not self-declared", description: "Small and verified beats large and claimed." },
      { title: "Privacy by design", description: "People agree what is recorded and shared, first." },
      { title: "Built with its users", description: "If it fails on a shop floor, it does not ship." },
      { title: "Honest stages", description: "Every project carries its real stage, plainly." },
    ],
  },

  team: {
    label: "Our team",
    title: "Small team, senior judgement",
    intro: "Eight people across leadership, architecture, security, design and build.",
    link: { label: "Meet the team", href: "/team" },
  },

  whereWeAre: {
    label: "Where we are",
    title: "India and the United States",
    paragraphs: [
      "Founder-funded, engineering in Chennai, leadership in the United States, building for the long term.",
      "First pilots: the Coimbatore foundry cluster and Tiruppur jobwork units, approached through their associations.",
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
      "Member of NVIDIA Inception, building on AWS with AWS Activate support. Google Cloud and Microsoft Azure are platforms we build on.",
  },

  cta: {
    title: "Have capacity to offer, or work to place?",
    description: "If you run a factory, place work with factories, or work with manufacturing clusters, we should talk.",
    primary: { label: "Contact Phaarvai", href: "/contact" },
  },
};
