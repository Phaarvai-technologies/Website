import type { Metadata } from "next";
import CapabilitiesPage from "@/views/capabilities";

export const metadata: Metadata = {
  title: "What We Do — Phaarvai",
  description:
    "Phaarvai's capability areas: smart infrastructure and digital twins, energy intelligence, industrial AI, AI for cities, voice and language access, and data platforms.",
};

export default function Page() {
  return <CapabilitiesPage />;
}
