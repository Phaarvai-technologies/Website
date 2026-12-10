import type { Metadata } from "next";
import ExtraProductPage from "@/views/products/ExtraProduct";
import { getExtraProduct } from "@/content/products-extra";

export const metadata: Metadata = {
  title: "AI Energy Demand Analytics | Phaarvai",
  description: "A prototype that forecasts energy demand, ranks savings opportunities and flags faults from meter and bill data.",
  alternates: { canonical: "https://www.phaarvai.com/products/ai-energy-demand-analytics" },
  openGraph: {
    url: "https://www.phaarvai.com/products/ai-energy-demand-analytics",
    title: "AI Energy Demand Analytics | Phaarvai",
    description: "A prototype that forecasts energy demand, ranks savings opportunities and flags faults from meter and bill data.",
  },
};

export default function Page() {
  return <ExtraProductPage product={getExtraProduct("ai-energy-demand-analytics")} />;
}
