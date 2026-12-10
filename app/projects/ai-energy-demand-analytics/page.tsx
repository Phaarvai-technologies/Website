import type { Metadata } from "next";
import SampleSandbox from "@/views/products/SampleSandbox";
import { getExtraProduct } from "@/content/products-extra";

export const metadata: Metadata = {
  title: "AI Energy Demand Analytics Sandbox | Phaarvai",
  description: "Explore AI Energy Demand Analytics on sample data in the Phaarvai demo sandbox. Nothing is stored.",
};

export default function Page() {
  return <SampleSandbox data={getExtraProduct("ai-energy-demand-analytics").sandbox} />;
}
