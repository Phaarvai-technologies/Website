import type { ProductContent } from "@/views/products/ProductPage";

/**
 * VYUHA and the restored earlier projects. Stage labels are honest:
 * VYUHA is a concept (plans and wireframes only, generic partner
 * wording, no partner named and no agreement claimed). The four
 * restored projects are prototypes from earlier work, shown with
 * sample-data sandboxes. No deployment or customer claims anywhere.
 */

export interface SandboxTab {
  id: string;
  label: string;
  title: string;
  description: string;
  metrics: { label: string; value: string }[];
  items: { title: string; detail: string; status: string }[];
  checklist: string[];
}

export interface SandboxData {
  name: string;
  productHref: string;
  stage: string;
  tabs: SandboxTab[];
}

export interface ExtraProduct {
  slug: string;
  stage: string;
  accent: string;
  modules: string[];
  content: ProductContent;
  sandbox: SandboxData;
}

export const vyuhaProduct: ExtraProduct = {
  slug: "vyuha",
  stage: "Concept",
  accent: "#2563EB",
  modules: [
    "Site Planner",
    "Commissioning Wizard",
    "Fused Common Operating Picture",
    "Energy + Cyber over 5G",
    "Proof / M&V Log",
  ],
  content: {
    hero: {
      label: "VYUHA by Phaarvai · Concept",
      headline: "An operations layer for tactical private 5G",
      subheadline:
        "VYUHA is a concept for the software layer that sits on partner radio and air-gapped hardware: plan the site, commission it step by step, run it from one operating picture, and prove what it did. Plans and wireframes only at this stage.",
      ctaPrimary: { label: "Try the demo sandbox", href: "/projects/vyuha" },
      ctaSecondary: { label: "Talk to us", href: "/contact" },
      note: "Concept stage. The sandbox runs on sample data.",
    },
    problem: {
      label: "The problem",
      title: "The radios arrive. The operations do not.",
      intro:
        "A tactical or private 5G deployment is more than radios. Someone has to plan coverage, bring the site up in the right order, watch energy and cyber health, and keep a record that stands up later. Today that work lives in spreadsheets, chat threads and memory.",
      points: [
        {
          title: "Planning is guesswork",
          description:
            "Site surveys, coverage expectations and power budgets are worked out in disconnected documents, so gaps surface only after the kit is on the ground.",
        },
        {
          title: "Commissioning depends on experts",
          description:
            "Bringing a site up safely takes a sequence of checks. Without a guided flow, the sequence depends on who happens to be present.",
        },
        {
          title: "No single picture, no proof",
          description:
            "Network, energy and security signals sit in separate tools, and there is no tamper-evident log of what was configured, measured and decided.",
        },
      ],
    },
    howItWorks: {
      label: "The concept",
      title: "Five modules, one operations layer",
      intro:
        "VYUHA is designed as software on top of partner-supplied radio access and air-gapped hardware. Phaarvai builds the planning, workflow, picture and proof layer; partners supply the radios and the secure hardware underneath.",
      points: [
        {
          title: "Site Planner",
          description:
            "Lay out the site before deployment: coverage areas, node positions, backhaul and power, with the assumptions recorded next to the plan.",
        },
        {
          title: "Commissioning Wizard",
          description:
            "A guided, step-by-step bring-up flow: checks in order, readings captured at each step, and a clear pass or hold at every gate.",
        },
        {
          title: "Fused Common Operating Picture",
          description:
            "Network status, site sensors, energy and alerts fused into one operating picture, so the team on site and the team supporting it see the same thing.",
        },
        {
          title: "Energy + Cyber over 5G",
          description:
            "Power draw, battery state and cyber health monitored over the same network, with alerts ranked by what needs action first.",
        },
        {
          title: "Proof / M&V Log",
          description:
            "A measurement and verification log of configurations, readings and decisions, kept so performance claims can be checked later.",
        },
      ],
    },
    demo: {
      label: "Demo sandbox",
      title: "Walk through the VYUHA concept",
      intro:
        "The sandbox shows the five modules on sample data: a sample site plan, a commissioning checklist you can work through, operating picture status cards, energy and cyber alerts, and a proof log. Nothing is stored.",
      cta: { label: "Open the VYUHA sandbox", href: "/projects/vyuha" },
    },
    whoItIsFor: {
      label: "Who it is for",
      title: "Teams that deploy connectivity where it is hard",
      intro:
        "VYUHA is aimed at the people who have to stand up private connectivity in demanding places and then run it accountably.",
      audiences: [
        {
          title: "Field deployment teams",
          description:
            "A guided path from site plan to a commissioned, working network, without depending on one expert being on site.",
        },
        {
          title: "Site operators",
          description:
            "One operating picture for network, energy and cyber health, with alerts that say what to do next.",
        },
        {
          title: "Programme owners",
          description:
            "A proof log that ties configuration and measurement together, so reported performance can be verified after the fact.",
        },
      ],
    },
    faq: {
      label: "Questions",
      title: "VYUHA, plainly",
      items: [
        {
          question: "What stage is VYUHA at?",
          answer:
            "Concept stage. The design, module structure and wireframes exist, and the sandbox shows the intended experience on sample data. It is not a deployed product and has no customers.",
        },
        {
          question: "Does Phaarvai build the radios?",
          answer:
            "No. VYUHA is the software operations layer. The radio access network and air-gapped hardware come from partners; VYUHA plans, commissions, monitors and proves the deployment on top of them.",
        },
        {
          question: "Why a proof log?",
          answer:
            "Tactical and private networks are often judged on claims made afterwards. A measurement and verification log records what was configured and measured at the time, so those claims can be checked.",
        },
        {
          question: "How does VYUHA connect to the rest of Phaarvai?",
          answer:
            "It reuses the same discipline as our other products: verified records, one operating picture per site, and measurement designed in from the start rather than added later.",
        },
      ],
    },
    finalCta: {
      title: "Help shape VYUHA",
      description:
        "If you deploy private or tactical connectivity, or supply the hardware underneath it, we would like to hear what the operations layer has to do for you.",
      primary: { label: "Start a conversation", href: "/contact" },
      secondary: { label: "Try the demo sandbox", href: "/projects/vyuha" },
    },
  },
  sandbox: {
    name: "VYUHA",
    productHref: "/products/vyuha",
    stage: "Concept · sample data",
    tabs: [
      {
        id: "planner",
        label: "Site Planner",
        title: "Sample site plan: Ridge Camp",
        description:
          "Coverage areas, node positions, backhaul and power laid out before deployment, with assumptions recorded next to the plan.",
        metrics: [
          { label: "Nodes planned", value: "6" },
          { label: "Coverage target", value: "2.4 km²" },
          { label: "Power budget", value: "3.8 kW" },
        ],
        items: [
          { title: "Node A: command post", detail: "Mast 12 m, sector antennas, fibre backhaul", status: "Planned" },
          { title: "Node B: vehicle park", detail: "Mast 9 m, wireless backhaul to Node A", status: "Planned" },
          { title: "Node C: perimeter east", detail: "Solar plus battery, relay only", status: "Check power" },
        ],
        checklist: ["Confirm mast positions on the ground", "Record backhaul assumptions", "Sign off the power budget"],
      },
      {
        id: "commissioning",
        label: "Commissioning",
        title: "Commissioning Wizard: Node A",
        description:
          "Guided bring-up in order. Work through the checklist: each gate captures a reading and gives a clear pass or hold.",
        metrics: [
          { label: "Gates", value: "5" },
          { label: "Readings captured", value: "Sample" },
          { label: "Site state", value: "Bring-up" },
        ],
        items: [
          { title: "Power and grounding", detail: "Supply stable, earth resistance within limit", status: "Pass" },
          { title: "Radio configuration", detail: "Band, power and neighbour list loaded from plan", status: "Pass" },
          { title: "Backhaul link test", detail: "Throughput and latency against plan values", status: "In check" },
        ],
        checklist: ["Verify power and grounding", "Load radio configuration from plan", "Run backhaul link test", "Register first test device", "Record readings in the proof log"],
      },
      {
        id: "cop",
        label: "Operating picture",
        title: "Fused Common Operating Picture",
        description:
          "Network, sensors, energy and alerts in one view, so the site team and the support team see the same picture.",
        metrics: [
          { label: "Nodes online", value: "5 of 6" },
          { label: "Devices attached", value: "148" },
          { label: "Open alerts", value: "2" },
        ],
        items: [
          { title: "Node C link degraded", detail: "Relay throughput below plan since 14:20", status: "Watch" },
          { title: "Perimeter sensor sweep", detail: "All sectors reporting on schedule", status: "Normal" },
          { title: "Backhaul utilisation", detail: "62 percent of planned capacity at peak", status: "Normal" },
        ],
        checklist: ["Review open alerts", "Confirm sensor sweep schedule", "Note picture state in the proof log"],
      },
      {
        id: "energy-cyber",
        label: "Energy + Cyber",
        title: "Energy and cyber health over 5G",
        description:
          "Power draw, battery state and cyber health monitored over the same network, alerts ranked by what needs action first.",
        metrics: [
          { label: "Site draw", value: "3.1 kW" },
          { label: "Battery reserve", value: "11 h" },
          { label: "Cyber posture", value: "No criticals" },
        ],
        items: [
          { title: "Node C battery trending low", detail: "Solar input below forecast, reserve 6 hours", status: "Action" },
          { title: "Firmware versions", detail: "All nodes on the approved build", status: "Normal" },
          { title: "Unrecognised device attempts", detail: "3 blocked at Node B in the last day", status: "Watch" },
        ],
        checklist: ["Check Node C solar and battery", "Review blocked device attempts", "Confirm firmware baseline"],
      },
      {
        id: "proof",
        label: "Proof Log",
        title: "Proof / M&V Log",
        description:
          "Configurations, readings and decisions recorded as they happen, so performance can be verified afterwards.",
        metrics: [
          { label: "Entries today", value: "37" },
          { label: "Gates passed", value: "4 of 5" },
          { label: "Log integrity", value: "Sealed" },
        ],
        items: [
          { title: "09:12 Node A commissioned", detail: "Readings attached, gate evidence sealed", status: "Recorded" },
          { title: "11:40 Plan change: Node C mast", detail: "Height raised to 12 m, reason noted", status: "Recorded" },
          { title: "14:20 Alert acknowledged", detail: "Node C link degradation, owner assigned", status: "Recorded" },
        ],
        checklist: ["Seal today's entries", "Export the log for review", "Attach measurement summary"],
      },
    ],
  },
};

export const legacyProducts: ExtraProduct[] = [
  {
    slug: "aiman-knowledge-commons",
    stage: "Prototype",
    accent: "#7C3AED",
    modules: ["Ask the commons", "Contribute knowledge", "Review and trust", "Cited answers"],
    content: {
      hero: {
        label: "AIMan Knowledge Commons by Phaarvai · Prototype",
        headline: "Shared knowledge, answered with its sources",
        subheadline:
          "AIMan Knowledge Commons is a prototype for communities and institutions whose know-how lives in people's heads and scattered documents: ask a question, get an answer grounded in the commons, with the source shown.",
        ctaPrimary: { label: "Try the demo sandbox", href: "/projects/aiman-knowledge-commons" },
        ctaSecondary: { label: "Talk to us", href: "/contact" },
        note: "Prototype stage. The sandbox runs on sample data.",
      },
      problem: {
        label: "The problem",
        title: "The knowledge exists. Finding it is the hard part.",
        intro:
          "Every community and institution runs on know-how: how a scheme actually works, how a machine is really set up, who solved this before. It is rarely written down where the next person can find it.",
        points: [
          {
            title: "Know-how walks away",
            description:
              "When experienced people move on, their practical knowledge goes with them, and the same questions get answered from scratch.",
          },
          {
            title: "Documents do not answer questions",
            description:
              "Manuals and circulars hold the facts, but nobody reads forty pages to answer one practical question at the moment it matters.",
          },
          {
            title: "Trust needs a source",
            description:
              "An answer without a source is a rumour. People act on knowledge they can trace back to a document or a named contributor.",
          },
        ],
      },
      howItWorks: {
        label: "The prototype",
        title: "Ask, contribute, review",
        intro:
          "The commons is built by its members and checked by its reviewers. AI does the finding and phrasing; people own the knowledge and the trust.",
        points: [
          {
            title: "Ask the commons",
            description:
              "Ask in plain language. The answer is composed from commons entries and documents, with citations you can open.",
          },
          {
            title: "Contribute knowledge",
            description:
              "Members add practical know-how as short entries: the situation, what worked, and what to watch for.",
          },
          {
            title: "Review and trust",
            description:
              "Reviewers check new entries, mark what is verified, and retire what is out of date, so the commons stays dependable.",
          },
          {
            title: "Cited answers",
            description:
              "Every answer shows where it came from, so a reader can judge it and follow it back to the source.",
          },
        ],
      },
      demo: {
        label: "Demo sandbox",
        title: "See the commons answer",
        intro:
          "The sandbox runs on a sample commons: ask sample questions, see cited answers, browse contributions and the review queue. Nothing is stored.",
        cta: { label: "Open the AIMan sandbox", href: "/projects/aiman-knowledge-commons" },
      },
      whoItIsFor: {
        label: "Who it is for",
        title: "Communities that run on shared know-how",
        intro:
          "The commons fits groups where practical knowledge is valuable, scattered and worth keeping.",
        audiences: [
          {
            title: "Industry clusters and associations",
            description:
              "Shared know-how on schemes, compliance, suppliers and shop-floor practice, kept current by the members who use it.",
          },
          {
            title: "Institutions and programmes",
            description:
              "Field knowledge from many sites brought into one place, so a lesson learned once is available everywhere.",
          },
          {
            title: "Professional communities",
            description:
              "A dependable memory for a community of practice, with review keeping quality high as it grows.",
          },
        ],
      },
      faq: {
        label: "Questions",
        title: "AIMan Knowledge Commons, plainly",
        items: [
          {
            question: "What stage is it at?",
            answer:
              "Prototype. The sandbox shows the ask, contribute and review experience on sample data. A production commons would be shaped with the community that owns the knowledge.",
          },
          {
            question: "How is this different from a chatbot over documents?",
            answer:
              "The commons is curated by people: entries are contributed, reviewed and retired. Answers cite those entries, so trust comes from the community's checking, not from the model's confidence.",
          },
          {
            question: "Who owns the knowledge?",
            answer:
              "The community does. Contributors are named, reviewers are accountable, and the commons can be exported. The platform serves the knowledge, not the other way round.",
          },
        ],
      },
      finalCta: {
        title: "Build a commons for your community",
        description:
          "If your cluster, institution or community runs on know-how that deserves a shared home, we would like to hear from you.",
        primary: { label: "Start a conversation", href: "/contact" },
        secondary: { label: "Try the demo sandbox", href: "/projects/aiman-knowledge-commons" },
      },
    },
    sandbox: {
      name: "AIMan Knowledge Commons",
      productHref: "/products/aiman-knowledge-commons",
      stage: "Prototype · sample data",
      tabs: [
        {
          id: "ask",
          label: "Ask",
          title: "Ask the commons",
          description:
            "Sample questions answered from commons entries, each with its source shown.",
          metrics: [
            { label: "Sample entries", value: "128" },
            { label: "Verified share", value: "82%" },
            { label: "Reviewers", value: "6" },
          ],
          items: [
            {
              title: "How do we claim the energy audit subsidy?",
              detail: "Answer cites the scheme circular summary and two member entries from units that claimed it.",
              status: "Cited",
            },
            {
              title: "What guarding does the inspector check first?",
              detail: "Answer cites the inspection checklist entry, verified by a reviewer.",
              status: "Verified",
            },
            {
              title: "Which labs test casting hardness nearby?",
              detail: "Answer lists three member-contributed labs with contact notes.",
              status: "Cited",
            },
          ],
          checklist: ["Open a cited source", "Mark an answer helpful", "Ask a follow-up question"],
        },
        {
          id: "contribute",
          label: "Contribute",
          title: "Contribute knowledge",
          description:
            "Short, practical entries from members: the situation, what worked, what to watch for.",
          metrics: [
            { label: "New this week", value: "9" },
            { label: "Contributors", value: "41" },
            { label: "Median entry", value: "120 words" },
          ],
          items: [
            { title: "Setting up the new furnace lining", detail: "Contributed by a foundry supervisor, with photos noted", status: "In review" },
            { title: "Renewing the factory licence online", detail: "Step list with the portal screens that confuse people", status: "Verified" },
            { title: "Monsoon storage for castings", detail: "Practical notes from two units in the cluster", status: "Verified" },
          ],
          checklist: ["Draft a short entry", "Attach the source document", "Send for review"],
        },
        {
          id: "review",
          label: "Review",
          title: "Review and trust",
          description:
            "Reviewers check entries, mark what is verified and retire what is out of date.",
          metrics: [
            { label: "In queue", value: "4" },
            { label: "Retired this month", value: "3" },
            { label: "Avg. review time", value: "2 days" },
          ],
          items: [
            { title: "Furnace lining entry", detail: "Needs a second source for the temperature claim", status: "Changes asked" },
            { title: "Subsidy deadline entry", detail: "Scheme dates changed, entry updated and re-verified", status: "Verified" },
            { title: "Old portal step list", detail: "Portal redesigned, entry retired with a pointer to the new one", status: "Retired" },
          ],
          checklist: ["Check the source", "Mark verified or ask for changes", "Retire out-of-date entries"],
        },
      ],
    },
  },
  {
    slug: "ai-energy-demand-analytics",
    stage: "Prototype",
    accent: "#D95D0B",
    modules: ["Demand forecast", "Peak and savings ranking", "Fault flags", "Bill evidence"],
    content: {
      hero: {
        label: "AI Energy Demand Analytics by Phaarvai · Prototype",
        headline: "See tomorrow's energy demand before it bills you",
        subheadline:
          "A prototype that forecasts energy demand for buildings and industrial units, ranks where savings hide, and flags faults as they appear, starting from the meter and bill data already available.",
        ctaPrimary: { label: "Try the demo sandbox", href: "/projects/ai-energy-demand-analytics" },
        ctaSecondary: { label: "Talk to us", href: "/contact" },
        note: "Prototype stage. The sandbox runs on sample data.",
      },
      problem: {
        label: "The problem",
        title: "Energy waste hides in plain sight",
        intro:
          "Most units see energy as a monthly bill, long after the waste happened. Peaks, idle loads and faults are visible in the data, but nobody has time to read it daily.",
        points: [
          {
            title: "Peaks set the bill",
            description:
              "Demand charges follow the highest peak, not the average. A few careless hours can price the whole month.",
          },
          {
            title: "Faults run for months",
            description:
              "A stuck damper, a leaking line or a machine idling overnight shows up as a slightly bigger bill, not an alarm.",
          },
          {
            title: "Savings need ranking",
            description:
              "Every audit lists opportunities. Without ranking by size and effort, the list becomes another document nobody acts on.",
          },
        ],
      },
      howItWorks: {
        label: "The prototype",
        title: "Measure, forecast, rank, flag",
        intro:
          "The prototype works from meter readings and bills first, so a unit can start before any new hardware is installed.",
        points: [
          {
            title: "Demand forecast",
            description:
              "Expected demand for the coming days, from recent patterns, production schedule and weather, so peaks can be planned around.",
          },
          {
            title: "Peak and savings ranking",
            description:
              "Saving opportunities ranked by estimated size and effort, with the working shown behind every number.",
          },
          {
            title: "Fault flags",
            description:
              "Unusual patterns flagged by unit and time: overnight load, weekend draw, sudden step changes.",
          },
          {
            title: "Bill evidence",
            description:
              "Forecast and flags tied back to bill lines, so the finance view and the engineering view agree.",
          },
        ],
      },
      demo: {
        label: "Demo sandbox",
        title: "See a sample unit's energy picture",
        intro:
          "The sandbox shows a sample industrial unit: a demand forecast, ranked savings and fault flags on sample data. Nothing is stored.",
        cta: { label: "Open the energy sandbox", href: "/projects/ai-energy-demand-analytics" },
      },
      whoItIsFor: {
        label: "Who it is for",
        title: "Units that pay for energy they do not use",
        intro:
          "Built for operators who feel the bill but do not have an energy team watching the data.",
        audiences: [
          {
            title: "Factories and foundries",
            description:
              "Peak management and idle-load flags for units where energy is a top-three cost.",
          },
          {
            title: "Building operators",
            description:
              "Fault flags and demand patterns across a portfolio, ranked by what to fix first.",
          },
          {
            title: "Energy programmes",
            description:
              "A measurement layer that shows whether an intervention actually saved what it promised.",
          },
        ],
      },
      faq: {
        label: "Questions",
        title: "AI Energy Demand Analytics, plainly",
        items: [
          {
            question: "What stage is it at?",
            answer:
              "Prototype. The sandbox demonstrates the forecast, ranking and flagging experience on sample data. It also informs XEnergy, our foundry energy work now in validation.",
          },
          {
            question: "Does it need new meters?",
            answer:
              "It starts from existing meter and bill data. Finer metering sharpens the flags, but the first picture comes from data the unit already has.",
          },
          {
            question: "How are savings estimates shown?",
            answer:
              "With the working visible: the pattern found, the hours involved and the rate applied, so an operator can check the number before acting on it.",
          },
        ],
      },
      finalCta: {
        title: "Put your energy data to work",
        description:
          "If energy cost is climbing and the bill is the only report you get, we would like to hear from you.",
        primary: { label: "Start a conversation", href: "/contact" },
        secondary: { label: "Try the demo sandbox", href: "/projects/ai-energy-demand-analytics" },
      },
    },
    sandbox: {
      name: "AI Energy Demand Analytics",
      productHref: "/products/ai-energy-demand-analytics",
      stage: "Prototype · sample data",
      tabs: [
        {
          id: "forecast",
          label: "Forecast",
          title: "Demand forecast: sample unit",
          description:
            "Expected demand for the coming days, with the peak window marked so it can be planned around.",
          metrics: [
            { label: "Forecast peak", value: "412 kW" },
            { label: "Peak window", value: "Tue 11:00" },
            { label: "Contract demand", value: "450 kW" },
          ],
          items: [
            { title: "Tuesday late morning peak", detail: "Furnace and compressor overlap drives the forecast peak", status: "Plan" },
            { title: "Weekend base load", detail: "Forecast 38 kW with production off", status: "Normal" },
            { title: "Weather effect", detail: "Hot spell adds an estimated 6 percent to cooling load", status: "Noted" },
          ],
          checklist: ["Review the peak window", "Stagger furnace starts", "Confirm contract demand headroom"],
        },
        {
          id: "savings",
          label: "Savings",
          title: "Ranked savings opportunities",
          description:
            "Opportunities ranked by estimated size and effort, working shown for each.",
          metrics: [
            { label: "Opportunities", value: "7" },
            { label: "Top saving", value: "Sample" },
            { label: "Payback range", value: "Weeks" },
          ],
          items: [
            { title: "Overnight idle load", detail: "Machines drawing power 23:00 to 05:00 with no production", status: "Fix first" },
            { title: "Compressed air leak pattern", detail: "Steady weekend draw consistent with a line leak", status: "Inspect" },
            { title: "Peak staggering", detail: "Shift one furnace start by 40 minutes to cut the peak", status: "Schedule" },
          ],
          checklist: ["Pick the first fix", "Assign an owner", "Re-measure after one week"],
        },
        {
          id: "faults",
          label: "Fault flags",
          title: "Fault flags by unit and time",
          description:
            "Unusual patterns flagged as they appear, tied back to bill lines.",
          metrics: [
            { label: "Open flags", value: "3" },
            { label: "Cleared this month", value: "5" },
            { label: "Data source", value: "Meter + bills" },
          ],
          items: [
            { title: "Step change in base load", detail: "Base load up 14 kW since the 3rd, no schedule change recorded", status: "Investigate" },
            { title: "Weekend draw above pattern", detail: "Sunday draw double the usual weekend level", status: "Watch" },
            { title: "Power factor dip", detail: "Below the incentive band on two afternoons", status: "Noted" },
          ],
          checklist: ["Walk the overnight load", "Check the capacitor bank", "Log what was found"],
        },
      ],
    },
  },
  {
    slug: "government-services-ai",
    stage: "Prototype",
    accent: "#0E7C86",
    modules: ["Citizen request intake", "Officer review", "Service dashboard", "Plain-language status"],
    content: {
      hero: {
        label: "Government Services AI by Phaarvai · Prototype",
        headline: "Public services people can actually follow",
        subheadline:
          "A prototype for citizen-facing government services: requests taken in plain language, officers reviewing with AI assistance, and every applicant able to see where their request stands.",
        ctaPrimary: { label: "Try the demo sandbox", href: "/projects/government-services-ai" },
        ctaSecondary: { label: "Talk to us", href: "/contact" },
        note: "Prototype stage. The sandbox runs on sample data.",
      },
      problem: {
        label: "The problem",
        title: "The service exists. The path to it does not.",
        intro:
          "Citizens face forms in official language, unclear document lists and silence after submission. Officers face queues of incomplete applications. Both sides lose time to the same gaps.",
        points: [
          {
            title: "Forms assume fluency",
            description:
              "Official language and digital-only flows shut out the citizens who most need the service.",
          },
          {
            title: "Incomplete applications queue twice",
            description:
              "Missing documents and mismatched details send applications back, doubling work for citizens and officers.",
          },
          {
            title: "Silence after submission",
            description:
              "Applicants cannot see where a request stands, so they visit offices and call helplines just to ask.",
          },
        ],
      },
      howItWorks: {
        label: "The prototype",
        title: "Intake, review, visibility",
        intro:
          "AI assists both sides: citizens describe their need in plain words, officers get a checked and summarised file, and status is visible throughout.",
        points: [
          {
            title: "Citizen request intake",
            description:
              "Guided intake in plain language, with the document list explained before submission, not after rejection.",
          },
          {
            title: "Officer review",
            description:
              "Applications arrive summarised and pre-checked, with mismatches flagged for the officer's judgement, never auto-decided.",
          },
          {
            title: "Plain-language status",
            description:
              "Applicants see each stage in words they understand, with what happens next and what is needed from them.",
          },
          {
            title: "Service dashboard",
            description:
              "Volumes, turnaround and bottlenecks visible to the department, so delays can be managed rather than discovered.",
          },
        ],
      },
      demo: {
        label: "Demo sandbox",
        title: "Follow a sample request end to end",
        intro:
          "The sandbox shows a sample citizen request, the officer review queue and a service dashboard, all on sample data. Nothing is stored.",
        cta: { label: "Open the services sandbox", href: "/projects/government-services-ai" },
      },
      whoItIsFor: {
        label: "Who it is for",
        title: "Departments that serve the public directly",
        intro:
          "For services where volume is high, language is a barrier and trust depends on visible progress.",
        audiences: [
          {
            title: "Citizens",
            description:
              "A request path in plain language, with documents explained up front and status always visible.",
          },
          {
            title: "Frontline officers",
            description:
              "Checked, summarised files and flagged mismatches, so officer time goes on judgement, not paperwork.",
          },
          {
            title: "Department leadership",
            description:
              "Turnaround and bottleneck data that shows where the service slows down and why.",
          },
        ],
      },
      faq: {
        label: "Questions",
        title: "Government Services AI, plainly",
        items: [
          {
            question: "What stage is it at?",
            answer:
              "Prototype. The sandbox demonstrates intake, review and dashboard flows on sample data. A production service would be shaped with the department that runs it.",
          },
          {
            question: "Does the AI decide applications?",
            answer:
              "No. It prepares, checks and summarises. Decisions stay with officers, and every flag shows its reason so it can be questioned.",
          },
          {
            question: "How does language access work?",
            answer:
              "Intake and status use plain language and can draw on Viveka, our voice and language layer, so citizens can hear explanations in their own language.",
          },
        ],
      },
      finalCta: {
        title: "Make a service easier to follow",
        description:
          "If your department runs a high-volume citizen service, we would like to hear where applicants and officers lose time.",
        primary: { label: "Start a conversation", href: "/contact" },
        secondary: { label: "Try the demo sandbox", href: "/projects/government-services-ai" },
      },
    },
    sandbox: {
      name: "Government Services AI",
      productHref: "/products/government-services-ai",
      stage: "Prototype · sample data",
      tabs: [
        {
          id: "intake",
          label: "Citizen request",
          title: "Sample request: income certificate",
          description:
            "Guided intake in plain language, documents explained before submission.",
          metrics: [
            { label: "Stage", value: "Documents" },
            { label: "Documents ready", value: "3 of 4" },
            { label: "Language", value: "Tamil" },
          ],
          items: [
            { title: "Identity proof", detail: "Uploaded and read back for confirmation", status: "Ready" },
            { title: "Address proof", detail: "Uploaded, name spelling matches", status: "Ready" },
            { title: "Income declaration", detail: "Explained in plain words, signature pending", status: "Needed" },
          ],
          checklist: ["Confirm details read back", "Sign the declaration", "Submit and note the reference"],
        },
        {
          id: "review",
          label: "Officer review",
          title: "Officer review queue",
          description:
            "Files arrive summarised and pre-checked. Flags show their reason; officers decide.",
          metrics: [
            { label: "In queue", value: "24" },
            { label: "Flagged", value: "5" },
            { label: "Median age", value: "2 days" },
          ],
          items: [
            { title: "Request 1042: name mismatch", detail: "Declaration spelling differs from identity proof", status: "Flagged" },
            { title: "Request 1043: complete file", detail: "All checks passed, summary attached", status: "Ready" },
            { title: "Request 1044: document unclear", detail: "Scan quality low, re-upload requested in plain words", status: "Returned" },
          ],
          checklist: ["Open the summary", "Check flagged items", "Record the decision and reason"],
        },
        {
          id: "dashboard",
          label: "Dashboard",
          title: "Service dashboard",
          description:
            "Volumes, turnaround and bottlenecks, so delays are managed rather than discovered.",
          metrics: [
            { label: "Requests this month", value: "Sample" },
            { label: "Median turnaround", value: "4 days" },
            { label: "Returned incomplete", value: "11%" },
          ],
          items: [
            { title: "Bottleneck: verification stage", detail: "Queue growing on Mondays after weekend submissions", status: "Watch" },
            { title: "Incomplete returns falling", detail: "Document guidance at intake is reducing returns", status: "Improving" },
            { title: "Status enquiries", detail: "Office visits for status down where tracking is visible", status: "Improving" },
          ],
          checklist: ["Review the bottleneck", "Adjust Monday staffing", "Publish turnaround summary"],
        },
      ],
    },
  },
  {
    slug: "resilience-resource-optimizer",
    stage: "Prototype",
    accent: "#1F9D66",
    modules: ["Risk map", "Resource planner", "Budget scenarios", "Transparency log"],
    content: {
      hero: {
        label: "Resilience Resource Optimizer by Phaarvai · Prototype",
        headline: "Put resilience money where the risk actually is",
        subheadline:
          "A prototype that maps local risk, plans resources against it and shows the trade-offs in the open: what gets covered, what does not, and why, for every budget scenario.",
        ctaPrimary: { label: "Try the demo sandbox", href: "/projects/resilience-resource-optimizer" },
        ctaSecondary: { label: "Talk to us", href: "/contact" },
        note: "Prototype stage. The sandbox runs on sample data.",
      },
      problem: {
        label: "The problem",
        title: "Resilience budgets are spent blind",
        intro:
          "Flood, heat and outage risk vary street by street, but resource planning often happens at district level with last year's spreadsheet. The places at highest risk are not always the places that get covered.",
        points: [
          {
            title: "Risk is local",
            description:
              "One ward floods, the next overheats. A single average hides both, and planning on the average protects neither.",
          },
          {
            title: "Trade-offs stay hidden",
            description:
              "Every budget leaves something uncovered. When the trade-off is not shown, the choice cannot be defended or improved.",
          },
          {
            title: "Plans and spending drift apart",
            description:
              "Without a public log tying money to the plan, nobody can check whether resources landed where the risk was.",
          },
        ],
      },
      howItWorks: {
        label: "The prototype",
        title: "Map the risk, plan the resources, show the working",
        intro:
          "The optimizer combines local risk layers with resource options and budget scenarios, and keeps every decision in a transparency log.",
        points: [
          {
            title: "Risk map",
            description:
              "Flood, heat, outage and vulnerability layers at ward level, so planning starts from where risk actually sits.",
          },
          {
            title: "Resource planner",
            description:
              "Shelters, pumps, cooling, backup power and crews matched against the risk map, with coverage shown per ward.",
          },
          {
            title: "Budget scenarios",
            description:
              "Compare what different budgets cover and leave uncovered, before the money is committed.",
          },
          {
            title: "Transparency log",
            description:
              "Decisions, allocations and changes recorded openly, so spending can be checked against the plan.",
          },
        ],
      },
      demo: {
        label: "Demo sandbox",
        title: "Plan resources for a sample district",
        intro:
          "The sandbox shows a sample risk map summary, a resource plan, budget scenarios and the transparency log, all on sample data. Nothing is stored.",
        cta: { label: "Open the resilience sandbox", href: "/projects/resilience-resource-optimizer" },
      },
      whoItIsFor: {
        label: "Who it is for",
        title: "Planners who must defend every allocation",
        intro:
          "For bodies that allocate scarce resilience resources and answer for the choices afterwards.",
        audiences: [
          {
            title: "City and district administrations",
            description:
              "Ward-level risk and coverage views that make allocation decisions explainable.",
          },
          {
            title: "Disaster management teams",
            description:
              "Resource placement planned against risk before the season, not improvised during it.",
          },
          {
            title: "Funders and auditors",
            description:
              "A transparency log tying money to plan, so outcomes can be verified ward by ward.",
          },
        ],
      },
      faq: {
        label: "Questions",
        title: "Resilience Resource Optimizer, plainly",
        items: [
          {
            question: "What stage is it at?",
            answer:
              "Prototype. The sandbox demonstrates risk mapping, planning and scenario comparison on sample data. A production deployment would be shaped with the administration that owns the data.",
          },
          {
            question: "Where does the risk data come from?",
            answer:
              "From layers the administration already holds or can obtain: flood history, heat mapping, outage records and vulnerability data, combined at ward level.",
          },
          {
            question: "Does the optimizer decide the budget?",
            answer:
              "No. It shows what each scenario covers and leaves uncovered. People decide, and the transparency log records the decision and its reasons.",
          },
        ],
      },
      finalCta: {
        title: "Plan resilience in the open",
        description:
          "If you allocate resilience resources and need the trade-offs visible, we would like to hear from you.",
        primary: { label: "Start a conversation", href: "/contact" },
        secondary: { label: "Try the demo sandbox", href: "/projects/resilience-resource-optimizer" },
      },
    },
    sandbox: {
      name: "Resilience Resource Optimizer",
      productHref: "/products/resilience-resource-optimizer",
      stage: "Prototype · sample data",
      tabs: [
        {
          id: "risk",
          label: "Risk map",
          title: "Sample district risk summary",
          description:
            "Ward-level risk layers combined, so planning starts from where risk sits.",
          metrics: [
            { label: "Wards mapped", value: "24" },
            { label: "High risk wards", value: "5" },
            { label: "Layers", value: "Flood · Heat · Outage" },
          ],
          items: [
            { title: "Ward 7: flood and vulnerability", detail: "Low-lying, dense housing, repeated waterlogging", status: "High" },
            { title: "Ward 12: heat exposure", detail: "Little tree cover, many outdoor workers", status: "High" },
            { title: "Ward 19: outage history", detail: "Feeder faults cluster in storm months", status: "Medium" },
          ],
          checklist: ["Review high risk wards", "Check layer freshness", "Note data gaps openly"],
        },
        {
          id: "planner",
          label: "Planner",
          title: "Resource planner",
          description:
            "Resources matched against the risk map, coverage shown per ward.",
          metrics: [
            { label: "Shelters planned", value: "8" },
            { label: "Pumps placed", value: "14" },
            { label: "Coverage of high risk", value: "Sample" },
          ],
          items: [
            { title: "Ward 7: two pumps, one shelter", detail: "Covers the waterlogging pocket and the school shelter", status: "Planned" },
            { title: "Ward 12: cooling points", detail: "Three shaded cooling points on worker routes", status: "Planned" },
            { title: "Ward 19: backup power", detail: "Generator for the clinic and water pumping", status: "Check budget" },
          ],
          checklist: ["Confirm shelter capacity", "Place pumps before the season", "Assign crew owners"],
        },
        {
          id: "scenarios",
          label: "Scenarios",
          title: "Budget scenarios and transparency",
          description:
            "What each budget covers and leaves uncovered, with decisions logged openly.",
          metrics: [
            { label: "Scenarios", value: "3" },
            { label: "Uncovered high risk", value: "Shown" },
            { label: "Log entries", value: "Sample" },
          ],
          items: [
            { title: "Scenario A: current budget", detail: "Covers 4 of 5 high risk wards, Ward 19 backup deferred", status: "Compared" },
            { title: "Scenario B: plus 15 percent", detail: "Covers all high risk wards, one medium ward added", status: "Compared" },
            { title: "Decision logged", detail: "Scenario B chosen, reasons and dissent recorded", status: "Recorded" },
          ],
          checklist: ["Compare uncovered risk", "Record the decision and reasons", "Publish the allocation log"],
        },
      ],
    },
  },
];

export const extraProducts: ExtraProduct[] = [vyuhaProduct, ...legacyProducts];

export function getExtraProduct(slug: string): ExtraProduct {
  const found = extraProducts.find((p) => p.slug === slug);
  if (!found) throw new Error(`Unknown extra product: ${slug}`);
  return found;
}
