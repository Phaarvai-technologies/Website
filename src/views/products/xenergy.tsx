import Link from "next/link";
import { ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export const XENERGY_DASHBOARD_URL =
  "https://staging.d10q1sifn101sf.amplifyapp.com";

const features = [
  {
    title: "One shared picture of power",
    description:
      "Occupants, feeders and peaks in one zone view, so an SEZ, campus or industrial estate plans power together instead of building by building.",
  },
  {
    title: "Agreement before action",
    description:
      "Demand shifting by consent: who agreed to what, when, and what happened next, recorded as evidence every participant can trust.",
  },
  {
    title: "Resilience, planned ahead",
    description:
      "Outage playbooks, solar and storage coordination, and peak management that keep shared infrastructure ready before a crisis, not during one.",
  },
];

export default function XEnergyProduct() {
  return (
    <>
      <section
        className="hero-vivid relative overflow-hidden pt-[calc(var(--site-nav-height)+2.5rem)] pb-20 md:pb-28"
        aria-label="XEnergy"
      >
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-3xl">
            <span className="label-mono mb-4 block">XEnergy</span>
            <h1 className="heading-hero mb-6">
              Plan power together, across the whole zone
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-9">
              XEnergy is collective power planning for SEZs, industrial
              estates and campuses where many occupants share feeders, peaks
              and solar. It coordinates demand by agreement, with a trusted
              record of what was decided and done.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-7">
              <a
                href={XENERGY_DASHBOARD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:shrink-0"
              >
                <Button size="lg" className="hero-cta-primary w-full sm:w-auto gap-2">
                  Open the example dashboard
                  <ExternalLink size={18} aria-hidden />
                </Button>
              </a>
              <Link href="/contact?intent=xenergy-pilot" className="sm:shrink-0">
                <Button size="lg" variant="outline" className="hero-cta-secondary w-full sm:w-auto">
                  Talk to us about a pilot
                </Button>
              </Link>
            </div>
            <p className="flex items-start gap-2 text-[15px] text-muted-foreground">
              <CheckCircle2 size={18} className="text-primary shrink-0 mt-0.5" aria-hidden />
              <span>
                The example dashboard shows zone overview, forecasts, scenarios
                and occupant views for a worked example estate.
              </span>
            </p>
          </div>
        </div>
      </section>

      <section className="section-y" aria-label="What XEnergy does">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="bg-card border border-border rounded-xl card-pad card-hover"
              >
                <h2 className="text-xl font-bold text-foreground mb-3">{feature.title}</h2>
                <p className="text-muted-foreground">{feature.description}</p>
              </article>
            ))}
          </div>
          <div className="text-center mt-12">
            <a href={XENERGY_DASHBOARD_URL} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="h-14 px-10 text-lg font-bold gap-2">
                Open the example dashboard
                <ArrowRight size={20} aria-hidden />
              </Button>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
