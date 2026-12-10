import type { Metadata } from "next";
import AboutPage from "@/views/about";

export const metadata: Metadata = {
  title: "About | Phaarvai",
  description:
    "Phaarvai Technologies Private Limited is a product company building from India and the United States, AI for infrastructure, industry and communities. Our vision, mission, team, products and where we honestly are.",
  alternates: {
    canonical: "https://www.phaarvai.com/about",
  },
  openGraph: {
    url: "https://www.phaarvai.com/about",
    title: "About | Phaarvai",
    description:
      "AI for good, built for the real world: XFactory, Viveka, VYUHA and a portfolio of earlier prototypes, each labelled with its honest stage.",
  },
};

export default function Page() {
  return <AboutPage />;
}
