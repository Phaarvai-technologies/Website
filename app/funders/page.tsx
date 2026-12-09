import type { Metadata } from "next";
import FundersPage from "@/views/funders";

export const metadata: Metadata = {
  title: "Funders & Partners — Phaarvai",
  description:
    "For funders, grant programmes and partners supporting manufacturing digitisation, MSME capacity and AI for industry: what Phaarvai is building and where support fits.",
  alternates: {
    canonical: "https://www.phaarvai.com/funders",
  },
  openGraph: {
    url: "https://www.phaarvai.com/funders",
    title: "Funders & Partners | Phaarvai",
    description:
      "Phaarvai is building XFactory, a verified capability record for factories, and Viveka, a multilingual voice layer. Where programmes and partners fit.",
  },
};

export default function Page() {
  return <FundersPage />;
}
