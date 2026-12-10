import type { Metadata } from "next";
import SampleSandbox from "@/views/products/SampleSandbox";
import { getExtraProduct } from "@/content/products-extra";

export const metadata: Metadata = {
  title: "AIMan Knowledge Commons Sandbox | Phaarvai",
  description: "Explore AIMan Knowledge Commons on sample data in the Phaarvai demo sandbox. Nothing is stored.",
};

export default function Page() {
  return <SampleSandbox data={getExtraProduct("aiman-knowledge-commons").sandbox} />;
}
