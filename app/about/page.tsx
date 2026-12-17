import type { Metadata } from "next";
import AboutPage from "@/views/about";

export const metadata: Metadata = {
  title: "About",
  description:
    "Phaarvai is a tech-forward product company building AI for industry, energy, language access and communities. Our vision, mission, team and products.",
  alternates: {
    canonical: "https://www.phaarvai.com/about",
  },
  openGraph: {
    url: "https://www.phaarvai.com/about",
    title: "About | Phaarvai",
    description:
      "AI for good, built for the real world: XFactory, XEnergy, Viveka and VYUHA.",
  },
};

export default function Page() {
  return <AboutPage />;
}
