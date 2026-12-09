import type { Metadata } from "next";
import ServicesPage from "@/views/services";

export const metadata: Metadata = {
  title: "Services — Applied AI & Intelligent Infrastructure | Phaarvai",
  description:
    "Phaarvai's services work for institutions: applied AI systems, intelligent infrastructure, data platforms, and decision intelligence. Kept separate from our products, XFactory and Viveka.",
  alternates: {
    canonical: "https://www.phaarvai.com/services",
  },
  openGraph: {
    url: "https://www.phaarvai.com/services",
    title: "Services | Phaarvai",
    description:
      "Applied AI systems, intelligent infrastructure, data platforms, and decision intelligence for institutions, separate from Phaarvai's products.",
  },
};

export default function Page() {
  return <ServicesPage />;
}
