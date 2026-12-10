import type { Metadata } from "next";
import TeamPage from "@/views/team";

export const metadata: Metadata = {
  title: "Our Team | Phaarvai",
  description:
    "Meet the Phaarvai team: engineers, architects and programme leads in Chennai building AI for infrastructure, industry and communities.",
  openGraph: {
    url: "https://phaarvai.com/team",
    title: "Our Team | Phaarvai",
    description:
      "Meet the Phaarvai team: engineers, architects and programme leads in Chennai building AI for infrastructure, industry and communities.",
  },
};

export default function Page() {
  return <TeamPage />;
}
