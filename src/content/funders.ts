/**
 * Funders & partners page. Written for the reviewer who arrives from an
 * application link with one minute and a scoring sheet.
 *
 * Sources: the locked company description and fact sheet in
 * CONVERSION-STRATEGY-2026-12-05.md and PHAARVAI-CAPABILITY-AND-
 * ELIGIBILITY-2026-12-07.md. No named opportunities, no deadlines, no
 * traction, revenue or milestone claims. No link to Services from this
 * page (the footer carries the only one).
 */
export const fundersContent = {
  header: {
    label: "Funders & Partners",
    title: "A product company, funded the way early products are",
    description:
      "Phaarvai is a pre-revenue product company at pilot stage. This page is the honest version: who we are, what we are building, the kinds of funding we fit, and what does not exist yet, stated as plainly as what does.",
  },
  whoWeAre: {
    title: "Who we are",
    // The locked company description, word for word.
    description:
      "Phaarvai Technologies Private Limited is a product company building XFactory, a spare-capacity discovery and matching platform for Indian MSME manufacturers. Phaarvai maps every machine in a factory and what it can actually do, verifies that capability on the ground, keeps the record current, and matches new requirements to the factories that can fulfil them, including work split across nearby units. Voice in Tamil on phones is the capture and validation layer for gathering and maintaining that know-how. It is not the product. Phaarvai also takes on selected custom software build work, which funds product development. That work is separate from the product, and it is not what the company is.",
    facts: [
      { label: "Legal name", value: "Phaarvai Technologies Private Limited" },
      { label: "Incorporated", value: "11 March 2026, Registrar of Companies, Chennai, India" },
      { label: "Recognition", value: "DPIIT recognised startup (Startup India), recognition DIPP288684. Registered with StartupTN" },
      { label: "Registered office", value: "116, Bhuvaneswari Nagar, Velachery, Chennai, Tamil Nadu 600042, India" },
      { label: "Team", value: "Four people: Praveen Ashok Kumar (founder and technical director), Priya Bakkiyaraj (product and programme lead), Jansi Rani Philip (technical lead, software developer, AI and backend), Swathi Sudhakar (software developer, ML and data analytics)" },
      { label: "Stage", value: "Pre-revenue. No paying customers, no signed pilots, no outside users yet. XFactory is in internal and assisted testing, product stage TRL 4" },
      { label: "Funding position", value: "Bootstrapped. Around US$10,000 of founder investment, US$0 raised externally, and the company is not currently raising" },
      { label: "Memberships", value: "NVIDIA Inception, active 5 November 2026 to 5 November 2027" },
      { label: "Contact", value: "praveen@phaarvai.com" },
    ],
  },
  mission: {
    title: "Why this matters",
    paragraphs: [
      "Small factories are excluded from formal demand for a simple reason: a buyer cannot verify what they can do. The factory knows its machines; nobody outside the gate does. So work goes to whoever is already known, and capable small units stay invisible.",
      "A verified capability record changes that. It gives a micro or small factory a digital identity for its machines that a buyer can rely on, because it was checked on the ground rather than claimed on a listing. Voice access in Tamil matters because the people who run these plants run them by phone.",
    ],
  },
  building: {
    title: "What we are building",
    items: [
      {
        title: "XFactory",
        description:
          "The lead product: spare-capacity discovery and matching from verified capability records, learning the capability graph of a whole industrial estate or cluster. The pilot ground we are preparing is the Coimbatore foundry cluster, approached association first. Until a pilot is signed, that is a plan, and we write it as one.",
      },
      {
        title: "Viveka, the voice layer",
        description:
          "A multilingual, voice-first document explainer in English, Tamil and Hindi, and the shared voice and language layer under our products. It is how capability know-how is gathered from the factory floor and kept current.",
      },
      {
        title: "The verified dataset",
        description:
          "The ownable asset: a curated machine capability knowledge base, a vision pipeline for machine identification and nameplate reading, and a human verification protocol. Together they produce a verified machine capability record that no listing marketplace has.",
      },
    ],
  },
  categories: {
    title: "The funding we fit, by category",
    intro:
      "Our pipeline is organised the way this page is: by category, judged on what funders in each category actually fund, not only on what their criteria pages say. For each category: what funders fund, what Phaarvai brings, and the stage we are honestly at.",
    items: [
      {
        title: "Manufacturing and MSME digitisation grants",
        fundersFund:
          "Non-dilutive support for digitising small manufacturers, building cluster capability, and opening market access for MSMEs, usually judged on the product, the plan and the ground it will be used on.",
        weBring:
          "XFactory is built for exactly this ground: MSME clusters, capability captured by phone in the language of the floor, and records verified in person rather than self-declared.",
        stage:
          "Product in internal and assisted testing, pilot preparation under way. The pilot ground is the Coimbatore foundry cluster, approached through its industry associations first.",
      },
      {
        title: "Industrial AI and computer vision",
        fundersFund:
          "Applied AI programmes back a demonstrable technical core: a working pipeline, a defensible method, and evidence it works outside a slide deck.",
        weBring:
          "The capture pipeline is built: guided phone video walkthroughs, machine identification, nameplate and serial plate reading including worn and stamped characters, a curated capability knowledge base, and evidence-graded records.",
        stage:
          "The pipeline produces a draft record that a human verifies before anything is published. We do not claim autonomous accuracy, and we say so in applications.",
      },
      {
        title: "Accelerator and venture programmes",
        fundersFund:
          "Accelerators select early product companies on problem validity, product quality and a working demonstration, often before any traction exists. Venture programmes add an equity cheque.",
        weBring:
          "A working MVP, a full-time founder, and a demonstration of the full flow, from walkthrough to verified record to matched requirement.",
        stage:
          "Pre-revenue and bootstrapped. We join accelerators where the fit is real. We are not raising an equity round, and we declare no round size or valuation unless our founder has approved one in writing.",
      },
      {
        title: "Research and university-partnered funding",
        fundersFund:
          "Research calls fund projects led by named academic investigators, with industry as the applying partner rather than the lead.",
        weBring:
          "An industry partner with a real deployment ground, a working vision and language pipeline, and a dataset problem (verified machine capability) that is genuinely research-shaped.",
        stage:
          "We have no university relationships yet, and we enter this category only reframed, with an academic co-investigator leading and Phaarvai as the industry partner. First approaches are single and specific, never a generic letter to a list.",
      },
      {
        title: "Pilot and procurement routes",
        fundersFund:
          "Buyers, anchor organisations and challenge programmes fund defined pilots: a named site, a bounded scope, and results that can be checked.",
        weBring:
          "One controlled pilot offer: one estate or cluster, every participating factory's machines mapped and verified, agreed records published, and live matching against real requirements during the pilot.",
        stage:
          "No signed pilots yet. The first pilot is the next step for the company, and its recruitment runs through the Coimbatore associations.",
      },
    ],
  },
  proof: {
    title: "Proof, honestly labelled",
    existsTitle: "What exists",
    exists: [
      "A built capture pipeline: walkthrough, machine identification, nameplate reading, capability knowledge base, human verification workflow",
      "A product in internal and assisted testing, with the verification method documented end to end",
      "A named pilot ground, the Coimbatore foundry cluster, researched at the level of its associations and parks",
      "Programme support on record: NVIDIA Inception membership, and US$10,000 of AWS Activate credits approved",
    ],
    notYetTitle: "What does not exist yet",
    notYet: [
      "No paying customers and no revenue",
      "No signed pilots and no outside users",
      "No verified directory of any stated size, and no match or outcome counts",
      "No university partner and no nonprofit partner, yet",
    ],
  },
  seeking: {
    title: "What we are asking for",
    points: [
      "Grants and non-dilutive programmes are our current route, in the categories above.",
      "Accelerators where the fit is real: working MVP and problem validity judged ahead of traction.",
      "Pilot funding tied to a named estate or cluster, with scope agreed in writing first.",
      "What we do not seek: an equity round, a valuation discussion, or any programme whose gate we do not honestly meet, including programmes gated at TRL 6 or above and nonprofit-restricted programmes in our own name. Nonprofit-restricted funding is legitimate for us only through a genuine nonprofit partner applying for its own system, with Phaarvai as the technical counterpart.",
    ],
  },
  working: {
    title: "How we work with funders and partners",
    points: [
      "Pilot first: support goes to defined pilots in named estates or clusters, with scope agreed in writing before work starts.",
      "Honest reporting: we report what the pilot actually finds, including low match rates or factories that decline, not only the good news.",
      "Privacy by design: only verified capability and availability are ever published. Factory production data and designs stay with the factory.",
      "Partners welcome: industry associations, cluster bodies and anchor buyers who can open doors to factories are as valuable to us as funding.",
    ],
  },
  cta: {
    title: "Funding a pilot, or opening a cluster?",
    description:
      "If your programme works in manufacturing digitisation, MSME capacity or industrial AI, or you can introduce us to an estate or cluster, write to praveen@phaarvai.com or use the contact page.",
    primary: { label: "Contact Phaarvai", href: "/contact" },
    secondary: { label: "See what we are building", href: "/" },
  },
};
