/**
 * Homepage: mission-led, in the order Praveen set on 9 Dec 2026.
 * Mission and the people served first, then the problem at human level,
 * what we are working toward (aims, honestly framed, never results),
 * our work, how we work, founder experience, partners low on the page,
 * and a closing invitation.
 *
 * Honesty rules: Phaarvai is pre-revenue, with no users and no signed
 * pilots yet. Impact is stated as aims and commitments only, with how
 * progress will be measured. No invented metrics, testimonials, clients
 * or impact numbers anywhere on this page.
 */
export const homeContent = {
  hero: {
    label: "Phaarvai",
    headline: "AI that serves the people large systems overlook",
    subheadline:
      "Phaarvai builds technology with small factories and the people who run them, and for anyone shut out by documents and systems that were never written in their language. Two efforts carry that mission today: XFactory, which makes what factories can do visible and verified, and Viveka, which explains documents out loud in English, Tamil and Hindi.",
    ctaPrimary: { label: "See what we are building", href: "/projects" },
    ctaSecondary: { label: "About Phaarvai", href: "/about" },
    note: "A young, bootstrapped product company in Chennai. We are at pilot stage, and we say so plainly.",
    graphCaption:
      "At the heart of XFactory is a verified capability graph: what each machine can do, checked on the ground, matched to the work that needs it.",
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
        title: "What a factory can do is locked inside its gate",
        description:
          "A factory's real know-how lives in the owner's head and on the shop floor: which machine can hold what, what the unit has made before, what it could make next. Almost none of it exists as a record anyone outside the gate can trust.",
      },
      {
        title: "Documents and systems speak the wrong language",
        description:
          "Official letters, application portals and business software assume fluent English and digital confidence. For people who work in Tamil or Hindi, a document they cannot fully read can decide whether they get an order, a scheme benefit, or a fair hearing.",
      },
    ],
  },
  aims: {
    label: "What we are working toward",
    title: "Three aims, stated as aims",
    intro:
      "These are commitments, not results. Our first pilots are still being sought, so there are no outcome numbers to show yet. What we can do now is say plainly what we are trying to change, and how we will measure it once the work starts. We will publish what the pilots find, including where we fall short.",
    items: [
      {
        title: "Idle capacity, put to work",
        statement:
          "Small factories in the clusters we work with can offer their verified spare capacity to the buyers who need it, instead of that capacity sitting invisible behind the factory gate.",
        measure:
          "How we will measure it: verified capability records published with each factory's agreement, and the requirements matched against them, reported after every pilot.",
      },
      {
        title: "Know-how that outlives the order book",
        statement:
          "What a factory's machines can do is recorded properly, in the factory's own words, checked on the ground, and kept current, so the knowledge does not live only in one person's memory.",
        measure:
          "How we will measure it: records created, records re-checked on schedule, and the share of records each factory has reviewed and approved itself.",
      },
      {
        title: "Documents people can act on",
        statement:
          "A person holding an official letter, a form or a notice can hear what it says and what it asks of them, in English, Tamil or Hindi, in plain words, and decide what to do next.",
        measure:
          "How we will measure it: documents explained through Viveka and the languages people choose, published as the service reaches people.",
      },
    ],
  },
  work: {
    label: "Our work",
    title: "What we are building",
    intro:
      "One lead product, a small portfolio behind it, each piece labelled with its honest stage: what is a live build, what is being validated, and what is still a concept.",
  },
  howWeWork: {
    label: "How we work",
    title: "Principles before products",
    intro:
      "The same three rules govern everything we build, whichever product it ships in.",
    principles: [
      {
        title: "Verified, not self-declared",
        description:
          "Nothing we publish rests on anyone's say-so. Capability is checked on the ground, by people, before it is shown to the world. If we have not verified it, we mark it as in check or we do not show it.",
      },
      {
        title: "Privacy by design",
        description:
          "Each factory agrees what is recorded and what is shared. We publish verified capability and availability only: no personal data, no production data, no proprietary designs, ever.",
      },
      {
        title: "Built with the people who will use it",
        description:
          "Factory owners and their teams, in their own language, on the phones they already carry. If something does not work standing on a shop floor, it does not ship.",
      },
    ],
  },
  finalCta: {
    title: "Build this with us",
    description:
      "If you run a small factory, place work with factories, work with manufacturing clusters, or fund work like this, we would like to hear from you.",
    primary: { label: "Start a conversation", href: "/contact" },
    secondary: { label: "Explore XFactory", href: "/products/xfactory" },
  },
};
