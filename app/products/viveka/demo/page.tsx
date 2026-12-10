import type { Metadata } from "next";
import VivekaDemoPage from "@/views/products/viveka-demo";

export const metadata: Metadata = {
  title: "Viveka Demo Sandbox | Phaarvai",
  description:
    "Try Viveka on sample documents: an electricity bill, a land record and a factory notice, explained in English, Tamil and Hindi.",
};

export default function Page() {
  return <VivekaDemoPage />;
}
