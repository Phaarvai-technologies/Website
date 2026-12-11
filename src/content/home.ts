/**
 * Homepage: company-first, per Praveen's direction on 9 Dec 2026 (phase 4).
 * Phaarvai leads as an AI for good company working across smart
 * infrastructure, energy, industry, cities and language access.
 * XFactory and the other products are the current builds inside that
 * company, not a wrapper the company is built around. Nothing on this
 * page asks for grants or funding; it shows a company with real work,
 * real depth and honest stage labels, so a funder, partner or customer
 * reading it can see there is something here.
 *
 * Honesty rules: Phaarvai is pre-revenue, pilot stage, no signed pilots
 * yet. Capability areas are grounded in programmes the founder has led
 * (Tier B: founder experience, no employer or programme names, no claim
 * on that work's results) and in Phaarvai's own products, each labelled.
 */
export const homeContent = {
  hero: {
    label: "Phaarvai · India · United States · AI for good",
    headline: "AI for good, built for the real world",
    subheadline:
      "We map what small factories can actually make, verify it on the ground, and match spare capacity to buyers who need it, in the languages people work in. The same approach runs through our work on energy, infrastructure and documents people cannot read.",
    ctaPrimary: { label: "Explore XFactory", href: "/products/xfactory" },
    ctaSecondary: { label: "Fund the Tamil Nadu pilot", href: "/programmes" },
    note: "XFactory is at pilot stage in Tamil Nadu, starting in the Coimbatore foundry and engineering cluster, with Tiruppur alongside.",
  },
  verifiedStrip: {
    title: "Verified, not self-declared",
    body: "Capability is checked on the ground, by people, before it is shown to the world. If we have not verified it, we mark it as in check or we do not show it.",
  },
  doors: {
    label: "Who we are for",
    title: "Three doors, one organisation",
    items: [
      {
        title: "Factory owners",
        body: "Put your factory on the map: a verified record of what your machines can do, shared only as you agree, so buyers can find your spare capacity.",
        link: { label: "Put your factory on the map", href: "/contact" },
      },
      {
        title: "Funders and partners",
        body: "Back a named programme for economic inclusion, with a place, a pilot and measures you can check: verified capacity across Tamil Nadu, starting in Coimbatore and Tiruppur.",
        link: { label: "Fund the Tamil Nadu pilot", href: "/programmes" },
      },
      {
        title: "Buyers",
        body: "Qualify a supplier on a checked capability record rather than a self-declared listing, and match requirements to verified spare capacity.",
        link: { label: "See how XFactory works", href: "/products/xfactory" },
      },
    ],
  },
  proofBar: [
    { value: "$40M+", label: "Programme portfolio our team members have led" },
    { value: "~100", label: "Facilities running building analytics our team has delivered" },
    { value: "DPIIT", label: "Recognised startup, Startup India, DIPP288684" },
    { value: "NVIDIA Inception", label: "Programme member" },
    { value: "AWS Activate", label: "Programme support, including cloud credits" },
  ],
  visionMission: {
    vision: {
      title: "Our vision",
      body: "Small factories, public systems and everyday citizens as visible and well served by technology as the largest organisations.",
    },
    mission: {
      title: "Our mission",
      body: "Applied AI that works in the field: verified factory capacity, documents in people's own language, intelligent infrastructure designed with its operators.",
    },
    link: { label: "Vision, mission and team", href: "/about" },
  },
  trackRecord: {
    label: "The experience behind Phaarvai",
    title: "Experience that shows up in the work",
    intro:
      "Phaarvai is a young company with an experienced team behind it. Between our engineers, architects and leadership, we bring 50+ years of combined experience delivering technology programmes: defining requirements, coordinating partners, checking data quality, and getting systems ready for operational use. That discipline shapes how we scope, build and support everything we ship.",
    stats: [
      { value: "50+", label: "Years of combined experience across the team" },
      { value: "$40M+", label: "Programme portfolio our team members have led" },
      { value: "~100", label: "Facilities running building analytics our team has delivered" },
    ],
  },
  capabilities: {
    label: "What we do",
    title: "Six areas, one thread: AI that serves the overlooked",
    homeTitle: "Three areas lead: industry, language, infrastructure",
    homeIntro:
      "Industrial AI and voice and language access carry our products today, on the smart infrastructure discipline behind them. The full capability story, all six areas, is on its own page.",
    intro:
      "Each area below grows out of programmes our founder has led and products Phaarvai is now building. The basis is stated on every card, so nothing here rests on a claim we cannot show.",
    items: [
      {
        title: "Smart infrastructure and digital twins",
        accent: "#0E7C86",
        line: "A live operating picture of buildings and installations: sensors, building systems and staff inputs in one place, so operators can see, decide and act.",
        basis: "Phaarvai's design direction: one operating picture per site, built on verified data and made for the people who run it.",
      },
      {
        title: "Energy intelligence",
        accent: "#D95D0B",
        line: "Find where energy is being wasted, rank the saving opportunities, and flag building faults by facility as they happen.",
        basis: "Phaarvai's approach: measure first, rank the savings, and show the working behind every number.",
      },
      {
        title: "Industrial AI",
        accent: "#2563EB",
        line: "Verified factory capability and spare capacity matching: what each machine can do, checked on the ground, matched to the work that needs it.",
        basis: "Our lead product: XFactory, with XPloreit computer vision underneath it.",
      },
      {
        title: "AI for cities and communities",
        accent: "#7C3AED",
        line: "Traffic and weather AI, city service dashboards and community platforms that help public systems respond faster and plan better.",
        basis: "Phaarvai's approach: practical AI for public systems, designed with the people who run them.",
      },
      {
        title: "Voice and language access",
        accent: "#1F9D66",
        line: "Documents and systems explained out loud, in plain words, in the language a person actually works in.",
        basis: "Our product: Viveka, a voice-first document explainer in English, Tamil and Hindi.",
      },
      {
        title: "Data platforms and decision dashboards",
        accent: "#C2255C",
        line: "The data plumbing and dashboards that turn scattered programme data into decisions: KPIs defined before building, one line of truth per programme.",
        basis: "How we build: the data plumbing first, the dashboard second, the decision always in view.",
      },
    ],
  },
  problem: {
    label: "Why we exist",
    title: "The people we build for are easy to overlook",
    intro:
      "Large systems are designed for large organisations: big factories with IT teams, and citizens who read official English with ease. The people below are neither, and the systems pass them by.",
    points: [
      {
        title: "Machines idle while work goes elsewhere",
        description:
          "A small factory is set up for one product cycle. Between orders its machines stand still, even when they could take other work. The owner watches capacity sit idle while buyers place that work far away, or do not place it at all.",
      },
      {
        title: "Buildings waste energy nobody measures",
        description:
          "Faults and waste hide inside building systems for years because nobody is watching the data. The savings are real, ranked and recoverable, but only for organisations that can afford the platforms that find them.",
      },
      {
        title: "Documents and systems speak the wrong language",
        description:
          "Official letters, application portals and business software assume fluent English and digital confidence. For people who work in Tamil or Hindi, a document they cannot fully read can decide whether they get an order, a scheme benefit, or a fair hearing.",
      },
    ],
  },
  marquee: [
    "Digital twins",
    "Energy savings, found and ranked",
    "Building fault alerts",
    "Verified factory capability",
    "Traffic and weather AI",
    "Voice in Tamil, Hindi and English",
    "Decision dashboards",
    "Smart infrastructure",
    "Computer vision",
    "Programme delivery",
  ],
  gallery: {
    label: "From the field",
    title: "The world we build for",
    intro:
      "Real places, real systems: the factory floor, the solar field, the control room and the city at rush hour. This is where our work has to hold up.",
    items: [
      {
        src: "/images/factory-cnc.jpg",
        alt: "Rows of CNC machining centres on a bright factory floor",
        caption: "Inside the factory: machines mapped, verified and matched",
        credit: "Photo: Marcin Wichary, CC BY 2.0, via Wikimedia Commons",
        span: "lg:col-span-7",
      },
      {
        src: "/images/solar-aerial.jpg",
        alt: "Aerial view of a solar farm beside a reservoir in Andhra Pradesh",
        caption: "Energy at scale: solar over Andhra Pradesh",
        credit: "Photo: Saiphani02, CC BY-SA 4.0, via Wikimedia Commons",
        span: "lg:col-span-5",
      },
      {
        src: "/images/control-room.jpg",
        alt: "A control room wall of monitors showing live system data",
        caption: "The operating picture: every system, one view",
        credit: "Photo: Siarhei Besarab, CC BY-SA 4.0, via Wikimedia Commons",
        span: "lg:col-span-5",
      },
      {
        src: "/images/chennai-interchange.jpg",
        alt: "Aerial view of the Madhavaram interchange in Chennai with traffic flowing through it",
        caption: "Chennai, moving",
        credit: "Photo: Saiphani02, CC BY-SA 4.0, via Wikimedia Commons",
        span: "lg:col-span-7",
      },
    ],
  },
  skills: {
    label: "The skillset",
    title: "Depth behind the breadth",
    intro:
      "Six capability areas stand on a real engineering and delivery skillset, built over 14 years of programmes and carried into every Phaarvai product. This is the team depth a partner or funder is actually backing.",
    groups: [
      {
        title: "AI and data",
        accent: "#7C3AED",
        items: ["Machine learning and predictive modelling", "Computer vision", "Time-series analytics", "Data engineering and pipelines", "Python, SQL, FastAPI", "Evaluation and KPI design"],
      },
      {
        title: "Energy and infrastructure",
        accent: "#D95D0B",
        items: ["Building analytics and fault alerts", "Digital twins", "Microgrids and distributed energy", "SCADA, BMS and metering", "IoT and sensor systems", "5G and secure networking"],
      },
      {
        title: "Platforms and engineering",
        accent: "#0E7C86",
        items: ["Cloud architecture, AWS and Azure", "APIs and microservices", "Dashboards and data products", "GIS and mapping", "Docker and Databricks", "Security aware delivery, NIST aligned"],
      },
      {
        title: "Programme leadership",
        accent: "#1F9D66",
        items: ["Technical programme management, PMP", "Multi-partner delivery", "Requirements and roadmaps", "Vendor and partner management", "Measurement and verification", "Field deployment at scale"],
      },
    ],
  },
  work: {
    label: "Our products",
    title: "What we are building now",
    intro:
      "The products that carry this work today, each labelled with its honest stage: what is a live build, what is being validated, and what is still a concept.",
  },
  howWeWork: {
    label: "How we work",
    title: "Principles before products",
    intro:
      "The same rules govern everything we build, whichever product it ships in.",
    principles: [
      {
        title: "Verified, not self-declared",
        description:
          "Nothing we publish rests on anyone's say-so. Capability is checked on the ground, by people, before it is shown to the world. If we have not verified it, we mark it as in check or we do not show it.",
      },
      {
        title: "Privacy by design",
        description:
          "The people we work with agree what is recorded and what is shared. We publish verified capability and availability only: no personal data, no production data, no proprietary designs, ever.",
      },
      {
        title: "Built with the people who will use it",
        description:
          "Factory owners, facility teams and citizens, in their own language, on the phones they already carry. If something does not work standing on a shop floor, it does not ship.",
      },
    ],
  },
  techBand: {
    label: "Technology we build on",
    items: [
      { name: "Amazon Web Services", logo: "/logos/amazonwebservices.svg" },
      { name: "Google Cloud", logo: "/logos/googlecloud.svg" },
      { name: "Microsoft Azure" },
      { name: "NVIDIA", logo: "/logos/nvidia.svg" },
      { name: "Vercel", logo: "/logos/vercel.svg" },
    ],
  },
  finalCta: {
    title: "Two ways to start",
    description:
      "Support the pilot that verifies spare factory capacity in Tamil Nadu and opens small manufacturers to buyers, or put your own factory on the map and be found by buyers who need what your machines can do.",
    primary: { label: "Fund the Tamil Nadu pilot", href: "/programmes" },
    secondary: { label: "Put your factory on the map", href: "/contact" },
  },
};
