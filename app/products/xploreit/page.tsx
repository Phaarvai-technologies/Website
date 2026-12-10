import type { Metadata } from "next";
import XPloreitProductPage from "@/views/products/xploreit";

export const metadata: Metadata = {
  title: "XPloreit — Walk the floor, we read the machines | Phaarvai",
  description:
    "XPloreit turns a guided phone video walkthrough into a structured draft of what a factory can do: machines identified, nameplates read, capability drafted for verification.",
  alternates: {
    canonical: "https://www.phaarvai.com/products/xploreit",
  },
  openGraph: {
    url: "https://www.phaarvai.com/products/xploreit",
    title: "XPloreit | Phaarvai",
    description:
      "Computer vision capture tooling under XFactory: guided walkthroughs, machine identification and nameplate reading.",
  },
};

export default function Page() {
  return <XPloreitProductPage />;
}
