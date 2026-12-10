import type { Metadata } from "next";
import VivekaProductPage from "@/views/products/viveka";

export const metadata: Metadata = {
  title: "Viveka — Documents explained, in your language | Phaarvai",
  description:
    "Viveka explains documents out loud in plain English, Tamil and Hindi: what it says, what it asks of you, and what happens next.",
  alternates: {
    canonical: "https://www.phaarvai.com/products/viveka",
  },
  openGraph: {
    url: "https://www.phaarvai.com/products/viveka",
    title: "Viveka | Phaarvai",
    description:
      "Voice-first document explainer in English, Tamil and Hindi, and the shared voice layer under Phaarvai's products.",
  },
};

export default function Page() {
  return <VivekaProductPage />;
}
