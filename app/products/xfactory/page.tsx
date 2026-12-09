import type { Metadata } from "next";
import XFactoryProductPage from "@/views/products/xfactory";

export const metadata: Metadata = {
  title: "XFactory — Factory capacity, verified and matched | Phaarvai",
  description:
    "XFactory maps what factories can actually make, verifies it on the ground, and matches new work to spare machine capacity. Nothing is self-declared.",
  alternates: {
    canonical: "https://www.phaarvai.com/products/xfactory",
  },
  openGraph: {
    url: "https://www.phaarvai.com/products/xfactory",
    title: "XFactory | Phaarvai",
    description:
      "Verified factory capability mapping and spare capacity matching, checked on the ground and never self-declared.",
  },
};

export default function Page() {
  return <XFactoryProductPage />;
}
