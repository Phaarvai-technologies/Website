import type { Metadata } from "next";
import ProgrammesPage from "@/views/programmes";

export const metadata: Metadata = {
  title: "Verified Capacity, Tamil Nadu | Phaarvai Programmes",
  description:
    "Phaarvai is verifying the spare capacity of small manufacturers in Tamil Nadu, starting in Coimbatore with Tiruppur alongside, so buyers can qualify a supplier on a checked record rather than a self-declared listing.",
  alternates: {
    canonical: "https://www.phaarvai.com/programmes",
  },
  openGraph: {
    url: "https://www.phaarvai.com/programmes",
    title: "Verified Capacity, Tamil Nadu",
    description:
      "Verified factory capability and spare capacity matching across Tamil Nadu, starting in Coimbatore and Tiruppur.",
  },
};

export default function Page() {
  return <ProgrammesPage />;
}
