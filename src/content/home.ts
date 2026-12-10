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
    label: "Phaarvai · AI for good",
    headline: "AI for good, built for the real world",
    subheadline:
      "Phaarvai is an AI company building products for the infrastructure, industry and communities that large systems overlook: the small factory whose capacity nobody can see, the building wasting energy nobody measures, the citizen holding a document they cannot read. We work across smart infrastructure, energy intelligence, industrial AI, cities and language access, and we build products that work in the field, not just in a deck.",
    ctaPrimary: { label: "See what we do", href: "#capabilities" },
    ctaSecondary: { label: "About Phaarvai", href: "/about" },
    note: "A young, bootstrapped product company in Chennai. Pilot stage, and we say so plainly.",
  },
  trackRecord: {
    label: "The experience behind Phaarvai",
    title: "A young company. A long track record.",
    intro:
      "Phaarvai was founded in 2026. The people building it have been delivering AI, energy and digital infrastructure programmes for a long time. These figures are our founder's record from the programmes he led before Phaarvai.",
    stats: [
      { value: "14+", label: "Years leading technology programmes" },
      { value: "$40M+", label: "Programme portfolio led by our founder" },
      { value: "~100", label: "Facilities running building analytics he led" },
      { value: "~800K", label: "Energy records analysed in his published, peer-reviewed research" },
      { value: "5+", label: "Years of smart infrastructure work, validated on live installations" },
    ],
    highlight:
      "Award-winning work: the traffic and weather AI our founder led was named 2023 Intelligent Infrastructure Application of the Year.",
    note: "That work was done in earlier roles. Its code, intellectual property and results belong to those programmes, not to Phaarvai. What carries into Phaarvai is the experience: what it takes to design, build and run systems like these, and keep them working in the real world.",
  },
  capabilities: {
    label: "What we do",
    title: "Six areas, one thread: AI that serves the overlooked",
    intro:
      "Each area below grows out of programmes our founder has led and products Phaarvai is now building. The basis is stated on every card, so nothing here rests on a claim we cannot show.",
    items: [
      {
        title: "Smart infrastructure and digital twins",
        accent: "#0E7C86",
        line: "A live operating picture of buildings and installations: sensors, building systems and staff inputs in one place, so operators can see, decide and act.",
        basis: "From programmes our founder led: digital twin and monitoring work on live installations, including a $3.35M twin and predictive maintenance investment case he co-led.",
      },
      {
        title: "Energy intelligence",
        accent: "#D95D0B",
        line: "Find where energy is being wasted, rank the saving opportunities, and flag building faults by facility as they happen.",
        basis: "From programmes our founder led: building analytics across roughly 100 facilities, and peer-reviewed research on energy prediction and fault detection published in IEEE Access.",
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
        basis: "From programmes our founder led: city AI detection running at 75% or higher accuracy across three categories, about 70% of detections ahead of resident reports, 99.8% system uptime, and an award-winning traffic and weather platform.",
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
        basis: "From programmes our founder led: programme monitoring dashboards and data platforms for large, multi-partner efforts, including a platform whose launch drew 975 registrants from more than 400 organisations.",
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
        caption: "Our home ground: Chennai, moving",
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
  finalCta: {
    title: "Build this with us",
    description:
      "If you run infrastructure, a factory, a city programme or a portfolio that backs work like this, we would like to hear from you.",
    primary: { label: "Start a conversation", href: "/contact" },
    secondary: { label: "Explore XFactory", href: "/products/xfactory" },
  },
};
