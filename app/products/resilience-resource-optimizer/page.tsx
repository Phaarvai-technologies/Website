import type { Metadata } from "next";
import ExtraProductPage from "@/views/products/ExtraProduct";
import { getExtraProduct } from "@/content/products-extra";

export const metadata: Metadata = {
  title: "Resilience Resource Optimizer | Phaarvai",
  description: "A prototype that maps local risk, plans resilience resources against it and shows budget trade-offs in the open.",
  alternates: { canonical: "https://www.phaarvai.com/products/resilience-resource-optimizer" },
  openGraph: {
    url: "https://www.phaarvai.com/products/resilience-resource-optimizer",
    title: "Resilience Resource Optimizer | Phaarvai",
    description: "A prototype that maps local risk, plans resilience resources against it and shows budget trade-offs in the open.",
  },
};

export default function Page() {
  return <ExtraProductPage product={getExtraProduct("resilience-resource-optimizer")} />;
}
