import type { Metadata } from "next";
import XEnergyProductPage from "@/views/products/xenergy";

export const metadata: Metadata = {
  title: "XEnergy — Collective power planning for SEZs and campuses | Phaarvai",
  description:
    "XEnergy helps SEZs, industrial estates and campuses plan power together: shared peaks, demand shifting by agreement, solar and storage coordination, and a trusted evidence record. Open the example dashboard.",
  alternates: {
    canonical: "https://www.phaarvai.com/products/xenergy",
  },
  openGraph: {
    url: "https://www.phaarvai.com/products/xenergy",
    title: "XEnergy | Phaarvai",
    description:
      "Collective power planning for SEZs, industrial estates and campuses, with an example dashboard.",
  },
};

export default function Page() {
  return <XEnergyProductPage />;
}
