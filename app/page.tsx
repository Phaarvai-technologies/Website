import type { Metadata } from "next";
import HomePage from "@/views/home";

export const metadata: Metadata = {
  title: "Phaarvai — AI that serves the people large systems overlook",
  description:
    "Phaarvai builds technology with small factories and the people who run them, and for anyone shut out by documents and systems not written in their language. Makers of XFactory and Viveka.",
  alternates: {
    canonical: "https://www.phaarvai.com/",
  },
  openGraph: {
    url: "https://www.phaarvai.com/",
    title: "Phaarvai — AI that serves the people large systems overlook",
    description:
      "Verified factory capability with XFactory, and documents explained in English, Tamil and Hindi with Viveka.",
  },
};

export default function Page() {
  return <HomePage />;
}
