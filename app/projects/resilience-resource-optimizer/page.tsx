import type { Metadata } from "next";
import SampleSandbox from "@/views/products/SampleSandbox";
import { getExtraProduct } from "@/content/products-extra";

export const metadata: Metadata = {
  title: "Resilience Resource Optimizer Sandbox | Phaarvai",
  description: "Explore Resilience Resource Optimizer on sample data in the Phaarvai demo sandbox. Nothing is stored.",
};

export default function Page() {
  return <SampleSandbox data={getExtraProduct("resilience-resource-optimizer").sandbox} />;
}
