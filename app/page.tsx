import type { Metadata } from "next";
import HomePage from "@/views/home";

export const metadata: Metadata = {
  title: "Phaarvai — XFactory: verified factory capability and spare capacity matching",
  description:
    "XFactory maps what factories can actually make, verifies it on the ground, and matches new work to spare machine capacity. From Phaarvai, also the makers of Viveka.",
  alternates: {
    canonical: "https://www.phaarvai.com/",
  },
  openGraph: {
    url: "https://www.phaarvai.com/",
    title: "Phaarvai — Factory capacity, verified and matched",
    description:
      "Verified factory capability mapping and spare capacity matching, checked on the ground and never self-declared.",
  },
};

export default function Page() {
  return <HomePage />;
}
