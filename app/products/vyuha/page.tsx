import type { Metadata } from "next";
import ExtraProductPage from "@/views/products/ExtraProduct";
import { getExtraProduct } from "@/content/products-extra";

export const metadata: Metadata = {
  title: "VYUHA: an operations layer for tactical private 5G | Phaarvai",
  description: "VYUHA is a concept for the software layer on partner radio and air-gapped hardware: site planning, guided commissioning, a fused operating picture, energy and cyber monitoring, and a proof log.",
  alternates: { canonical: "https://www.phaarvai.com/products/vyuha" },
  openGraph: {
    url: "https://www.phaarvai.com/products/vyuha",
    title: "VYUHA | Phaarvai",
    description: "VYUHA is a concept for the software layer on partner radio and air-gapped hardware: site planning, guided commissioning, a fused operating picture, energy and cyber monitoring, and a proof log.",
  },
};

export default function Page() {
  return <ExtraProductPage product={getExtraProduct("vyuha")} />;
}
