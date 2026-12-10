export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialization: string;
  bio: string;
  expertise: string[];
  achievements: string[];
  systemsDelivered: string[];
  certifications?: string[];
  linkedin: string;
  github?: string;
  photo?: string;
  initials: string;
}

/**
 * Team page, restored from the previous website and brought in line
 * with the current site's honesty rules: people, photos, roles and
 * expertise carry over; inflated delivery metrics and unverifiable
 * system claims do not. Experience figures are the approved combined
 * ones used on the homepage.
 */
export const teamContent = {
  hero: {
    label: "Our team",
    title: "The people behind Phaarvai",
    subtitle:
      "Engineers, architects and programme leads in India and the United States, building AI products for infrastructure, industry and communities. Small team, senior judgement, hands on the work.",
  },

  collectiveImpact: {
    label: "Experience behind the team",
    title: "Young company, experienced hands",
    description:
      "Phaarvai is a young company. The judgement behind it is not new: our team members have led large technology programmes, building analytics across many facilities, and now bring that discipline to products of our own.",
  },

  credibilityMetrics: [
    { label: "Years of combined experience across the team", value: "50+" },
    { label: "Programme portfolio our team members have led", value: "$40M+" },
    { label: "Facilities running building analytics our team has delivered", value: "~100" },
    { label: "Home bases, building for India, the US and beyond", value: "Chennai · United States" },
  ],

  members: [
    {
      id: "praveen-ashok-kumar",
      name: "Praveen Ashok Kumar",
      role: "Founder and Technical Director",
      specialization: "AI systems, digital twins and smart infrastructure",
      bio: "Founded Phaarvai and leads its product and technical direction. Brings 14+ years in technology and programme delivery, a master's degree from New York University, PMP certification, and co-authored peer-reviewed research. His way of working shapes the company: requirements first, data quality checked, systems ready for operational use.",
      expertise: [
        "Digital Twins",
        "IoT Systems",
        "Cloud Infrastructure",
        "Smart Infrastructure",
        "Systems Architecture",
        "Programme Leadership",
      ],
      achievements: [
        "14+ years across technology and programme delivery",
        "Master's degree from New York University, PMP certified",
        "Co-author of peer-reviewed research",
        "Leads Phaarvai product direction, from XFactory to VYUHA",
      ],
      systemsDelivered: [
        "XFactory product direction and pilot design",
        "Digital twin and smart infrastructure programme leadership",
        "Building analytics and energy intelligence design",
        "Multi-partner delivery and evaluation frameworks",
      ],
      linkedin: "https://www.linkedin.com/in/praveenashok",
      photo: "/images/team/praveen.jpg",
      initials: "PA",
    },
    {
      id: "prathipa-ashok-kumar",
      name: "Prathipa Ashok Kumar",
      role: "Business & Strategy Lead",
      specialization: "Institutional partnerships and programme strategy",
      bio: "Leads business and strategy at Phaarvai: partnerships, positioning and the path from product to institution. Translates complex engineering work into clear offers that partners and customers can act on.",
      expertise: [
        "Business Strategy",
        "Institutional Partnerships",
        "Public Sector Technology",
        "Programme Delivery",
        "Research & Innovation",
      ],
      achievements: [
        "Leads Phaarvai partnerships and market strategy",
        "Coordinates multi-stakeholder programme delivery",
        "Shapes how Phaarvai products are positioned for institutions",
        "Builds delivery frameworks for public-sector modernisation work",
      ],
      systemsDelivered: [
        "Partnership and pilot strategy for XFactory",
        "Institutional engagement planning",
        "Product positioning and go-to-market groundwork",
        "Multi-partner programme coordination",
      ],
      linkedin: "https://www.linkedin.com/in/prathipa-ashok",
      photo: "/images/team/prathipa.jpg",
      initials: "PA",
    },
    {
      id: "raghavan-kothandaraman",
      name: "Raghavan Kothandaraman",
      role: "Software Architect / Tech Lead",
      specialization: "Distributed systems and real-time data platforms",
      bio: "Designs the data and platform architecture under Phaarvai's products: ingestion, capability records and the services that keep them current. Specialises in high-throughput systems on AWS and in designs that stay simple under load.",
      expertise: [
        "Distributed Systems",
        "Data Engineering",
        "Cloud Infrastructure",
        "Systems Architecture",
        "Enterprise Platforms",
      ],
      achievements: [
        "Architects Phaarvai's verified capability record and data platform",
        "Deep experience with large-scale ingestion and catalog systems",
        "Designs high-availability services on AWS",
        "Mentors the engineering team on system design",
      ],
      systemsDelivered: [
        "Capability graph and matching platform design",
        "Real-time data pipeline architecture",
        "AWS-scale distributed service design",
        "Enterprise data platform backends",
      ],
      linkedin: "https://www.linkedin.com/in/raghavankothandaraman",
      photo: "/images/team/raghavan.jpg",
      initials: "RK",
    },
    {
      id: "udhgee-murugesan",
      name: "Udhgee Murugesan",
      role: "Security Architect / Lead",
      specialization: "AI security architecture and secure cloud deployment",
      bio: "Owns security architecture at Phaarvai: threat modelling, identity governance and cloud security controls built into how products are designed and deployed, including for air-gapped and sensitive environments.",
      expertise: [
        "Cybersecurity",
        "AI Systems",
        "Cloud Infrastructure",
        "DevSecOps",
        "Distributed Systems",
      ],
      achievements: [
        "Designs secure AI deployment patterns for Phaarvai products",
        "Threat modelling and identity governance on AWS",
        "Security controls for governed, high-sensitivity environments",
        "DevSecOps practices across the product stack",
      ],
      systemsDelivered: [
        "Secure deployment architecture for XFactory",
        "Cloud security and identity governance design",
        "Threat-modelled AI application patterns",
        "Security review for partner and pilot deployments",
      ],
      linkedin: "https://www.linkedin.com/in/udhgee",
      photo: "/images/team/udhgee.jpg",
      initials: "UM",
    },
    {
      id: "priyanka-praveen",
      name: "Priyanka Praveen",
      role: "Architect & Design Specialist",
      specialization: "Systems design and UX architecture for operational platforms",
      bio: "Designs the interfaces operators actually use: dashboards, control views and accessible, multilingual product experiences that bridge infrastructure complexity and the people running it. Also a director of the company.",
      expertise: [
        "Systems Architecture",
        "UX Architecture",
        "Operational Technology",
        "Accessibility",
        "Research & Innovation",
      ],
      achievements: [
        "Designs Phaarvai's operational dashboards and product interfaces",
        "Accessible, multilingual design for institutional users",
        "Bridges spatial design and systems thinking for OT products",
        "Sets UX standards across Phaarvai products",
      ],
      systemsDelivered: [
        "Operational dashboard and control interfaces",
        "Institutional platform UX architecture",
        "Accessibility-compliant product design",
        "Design systems for factory and field tools",
      ],
      linkedin: "https://www.linkedin.com/in/ar-priyanka-praveen-8bb34418a",
      photo: "/images/team/priyanka.jpg",
      initials: "PP",
    },
    {
      id: "priyadharshini-bakkiyaraj",
      name: "Priyadharshini Bakkiyaraj",
      role: "Frontend Engineer & CX",
      specialization: "Full-stack web applications and customer experience",
      bio: "Builds Phaarvai's web experiences end to end and leads customer-facing work with factories: onboarding, manufacturer calls and the feedback loop from the shop floor into the product. Works across React, Node.js and MongoDB.",
      expertise: [
        "Frontend Engineering",
        "Full Stack Development",
        "Customer Experience",
        "Backend Systems",
        "AI Applications",
      ],
      achievements: [
        "Leads manufacturer onboarding and CX for XFactory",
        "Builds full-stack features across the Phaarvai product surface",
        "Built AI content and chat applications with authentication and history",
        "Delivered role-based web platforms with REST API integration",
      ],
      systemsDelivered: [
        "XFactory manufacturer and visionary web flows",
        "Phaarvai website and product pages",
        "AI content generation and chat applications",
        "Recruitment platform with role-based access",
      ],
      linkedin: "https://www.linkedin.com/in/priyadharshinibakkiyaraj-60a1a52bb",
      photo: "/images/team/priyadharshini.png",
      initials: "PB",
    },
    {
      id: "jansi-rani-philip",
      name: "Jansi Rani Philip",
      role: "Software Developer, AI and Backend",
      specialization: "Python, Django and Vue.js platforms, AI features",
      bio: "Technical lead for day-to-day build work and mentor to the team. Builds scalable web applications with Python, Django, Vue.js and PostgreSQL, from API-backed modules to cloud-deployed systems, and leads feature delivery across the lifecycle.",
      expertise: [
        "Backend Systems",
        "Full Stack Development",
        "Frontend Engineering",
        "Databases",
        "Cloud & DevOps",
      ],
      achievements: [
        "Technical lead and mentor within the Phaarvai build team",
        "Improved data retrieval performance in production Django systems",
        "Led frontend migration from Vue 2 to Vue 3",
        "Runs end-to-end delivery: requirements, design, sprints, release",
      ],
      systemsDelivered: [
        "XFactory backend services and APIs",
        "Python/Django and Vue.js applications on PostgreSQL",
        "REST API tracking and workflow systems",
        "Automation-focused web applications",
      ],
      linkedin: "https://www.linkedin.com/in/jansi-rani-philip/",
      photo: "/images/team/jansi.png",
      initials: "JR",
    },
    {
      id: "swathi-sudhakar",
      name: "Swathi Sudhakar",
      role: "Software Developer, ML and Data Analytics",
      specialization: "Machine learning, data analytics and full-stack web",
      bio: "Works on the ML and data side of Phaarvai's products, and builds full-stack applications with Python, Django, React and FastAPI. Published researcher in deep learning for audio classification.",
      expertise: [
        "Machine Learning",
        "Data Analytics",
        "Full Stack Development",
        "Backend Systems",
        "AI Applications",
      ],
      achievements: [
        "Published an IEEE paper on infant cry classification using deep learning",
        "Builds ML and analytics features for Phaarvai products",
        "Built an AI-powered CRM workflow for healthcare professionals",
        "Full-stack delivery across Django, React and FastAPI",
      ],
      systemsDelivered: [
        "Data analytics and ML prototypes for XFactory and XEnergy",
        "AI-first CRM with LLM integration",
        "Django and React web applications",
        "REST API services with FastAPI",
      ],
      linkedin: "https://www.linkedin.com/in/s-swathi2003/",
      photo: "/images/team/swathi.png",
      initials: "SS",
    },
  ] satisfies TeamMember[],

  mission: {
    label: "How we work",
    title: "Ownership from architecture to operations",
    body: "Every team member owns outcomes, not tickets: the design, the build, the check that it works in the real world, and the support after it ships. We would rather show a small thing verified than a large thing claimed.",
  },
};

export type TeamContent = typeof teamContent;
