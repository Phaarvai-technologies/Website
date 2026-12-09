import type { Metadata } from "next";
import AboutPage from "@/views/about";

export const metadata: Metadata = {
  title: "About | Phaarvai",
  description:
    "Phaarvai Technologies Private Limited is a product company in Chennai building XFactory, the verified capability record for factories, and Viveka, a voice-first document explainer. Who we are, what we build, and where we honestly are.",
  alternates: {
    canonical: "https://www.phaarvai.com/about",
  },
  openGraph: {
    url: "https://www.phaarvai.com/about",
    title: "About | Phaarvai",
    description:
      "Phaarvai makes the real capability of small factories visible and verified, so spare machine capacity can be found and matched to the work that needs it.",
  },
};

export default function Page() {
  return <AboutPage />;
}
