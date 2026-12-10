import type { Metadata } from "next";
import ProjectsPage from "@/views/projects";

export const metadata: Metadata = {
  title: "Products and Projects | Phaarvai",
  description:
    "XFactory leads, with Viveka, XPloreit, VYUHA, AIMan Knowledge Commons and earlier prototypes at their honest stages, each with a sample-data demo sandbox.",
};

export default function Page() {
  return <ProjectsPage />;
}
