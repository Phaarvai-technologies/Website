import type { Metadata } from "next";
import ProductsPage from "@/views/products";
export const metadata: Metadata = {
  title: "Products | Phaarvai",
  description: "Phaarvai products for industry, energy, voice and infrastructure: XFactory, XEnergy, Viveka, XPloreit and the wider portfolio in one catalogue.",
  alternates: { canonical: "https://www.phaarvai.com/products" },
  openGraph: { url: "https://www.phaarvai.com/products", title: "Products | Phaarvai", description: "One product catalogue for verified industrial capability, collective power planning, voice and infrastructure intelligence." },
};
export default function Page() { return <ProductsPage />; }
