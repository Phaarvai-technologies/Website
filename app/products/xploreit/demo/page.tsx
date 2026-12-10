import type { Metadata } from "next";
import XPloreitDemoPage from "@/views/products/xploreit-demo";

export const metadata: Metadata = {
  title: "XPloreit Demo Sandbox | Phaarvai",
  description:
    "See a sample walkthrough become a draft capability record: machines detected, a nameplate read, every field carrying its verification status.",
};

export default function Page() {
  return <XPloreitDemoPage />;
}
