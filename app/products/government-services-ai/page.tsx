import type { Metadata } from "next";
import ExtraProductPage from "@/views/products/ExtraProduct";
import { getExtraProduct } from "@/content/products-extra";

export const metadata: Metadata = {
  title: "Government Services AI | Phaarvai",
  description: "A prototype for citizen services: plain-language intake, officer review with AI assistance, and visible request status.",
  alternates: { canonical: "https://www.phaarvai.com/products/government-services-ai" },
  openGraph: {
    url: "https://www.phaarvai.com/products/government-services-ai",
    title: "Government Services AI | Phaarvai",
    description: "A prototype for citizen services: plain-language intake, officer review with AI assistance, and visible request status.",
  },
};

export default function Page() {
  return <ExtraProductPage product={getExtraProduct("government-services-ai")} />;
}
