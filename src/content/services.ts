export const servicesContent = {
  header: {
    label: "Services",
    title: "Services for institutions, kept separate from our products",
    description:
      "Phaarvai is a product company: XFactory and Viveka are our products. Alongside them, we take on a small number of services engagements for governments, enterprises and research institutions. This page describes that services work, so it is never confused with the products.",
  },
  areas: [
    {
      id: "applied-ai",
      title: "Applied AI Systems",
      description:
        "Production AI platforms, agents, and orchestration engineered for complex operational environments.",
      items: ["AI workflows and agents", "Decision-support systems", "Human-in-the-loop AI", "AI-assisted knowledge systems"],
    },
    {
      id: "intelligent-infrastructure",
      title: "Intelligent Infrastructure",
      description:
        "IoT, digital twins, and connected systems that integrate physical operations with AI-driven intelligence.",
      items: ["Connected sensing and IoT", "Digital twins", "Edge and OT integration", "Operational monitoring"],
    },
    {
      id: "data-platforms",
      title: "Data & Operational Platforms",
      description:
        "Scalable data pipelines, analytics, and software platforms that power real-time institutional operations.",
      items: ["Data pipelines and integration", "Analytics platforms", "Streaming architectures", "Cloud-native infrastructure"],
    },
    {
      id: "decision-automation",
      title: "Decision Intelligence & Automation",
      description:
        "AI-enabled workflows and automation that convert complex signals into actionable operational decisions.",
      items: ["Workflow automation", "Signal-to-decision pipelines", "Operational dashboards", "Governance and audit trails"],
    },
  ],
  process: {
    title: "How an engagement runs",
    steps: [
      { step: "01", title: "Scope", description: "Define systems, environments, and objectives." },
      { step: "02", title: "Architect", description: "AI infrastructure, data flows, and security." },
      { step: "03", title: "Build", description: "Platforms, agents, and infrastructure components." },
      { step: "04", title: "Deploy", description: "Pilot, operationalize, and scale with outcomes." },
    ],
  },
  note: {
    title: "Products and services are not the same thing",
    description:
      "Buying a service from Phaarvai does not put a factory on XFactory, and joining XFactory is not a services engagement. If you are here for the products, start from the homepage. If you need a system built or deployed for your institution, talk to us here.",
  },
  cta: {
    title: "Have a system to build or deploy?",
    description: "Tell us about the environment, the problem, and the timeline. We will reply with whether we are the right team for it.",
    primary: { label: "Contact Phaarvai", href: "/contact" },
    secondary: { label: "See the products instead", href: "/" },
  },
};
