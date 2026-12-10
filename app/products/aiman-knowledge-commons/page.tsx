import type { Metadata } from "next";
import ExtraProductPage from "@/views/products/ExtraProduct";
import { getExtraProduct } from "@/content/products-extra";

export const metadata: Metadata = {
  title: "AIMan Knowledge Commons | Phaarvai",
  description: "A prototype commons where communities contribute and review practical know-how, and questions are answered with cited sources.",
  alternates: { canonical: "https://www.phaarvai.com/products/aiman-knowledge-commons" },
  openGraph: {
    url: "https://www.phaarvai.com/products/aiman-knowledge-commons",
    title: "AIMan Knowledge Commons | Phaarvai",
    description: "A prototype commons where communities contribute and review practical know-how, and questions are answered with cited sources.",
  },
};

export default function Page() {
  return <ExtraProductPage product={getExtraProduct("aiman-knowledge-commons")} />;
}
