import Link from "next/link";
import { ArrowRight, CheckCircle2, ExternalLink, Play } from "lucide-react";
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

      <section className="section-y border-t border-border" aria-label="Watch XEnergy">
        <div className="container mx-auto px-6 md:px-12">
          <span className="label-mono mb-4 block">Watch</span>
          <h2 className="heading-section mb-8">See XEnergy in action</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-4xl">
            {[
              { id: "h_nkfOXrSmk", lang: "English \u00b7 1:39", title: "Collective Power Planning for SEZs and Campuses", desc: "Planning power together across occupants for resilience and efficiency." },
              { id: "t69brGzDEbg", lang: "Walkthrough \u00b7 4:21", title: "XEnergy Walkthrough: Collective Power Planning", desc: "A guided walkthrough of the XEnergy dashboard and planning workflow." },
            ].map((v) => (
              <a key={v.id} href={`https://youtu.be/${v.id}`} target="_blank" rel="noreferrer" className="group bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all" aria-label={`Watch on YouTube: ${v.title}`}>
                <span className="relative block aspect-video overflow-hidden bg-slate-900">
                  <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" loading="lazy" width={480} height={360} className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-300" />
                  <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 grid place-items-center h-14 w-14 rounded-full bg-red-600 text-white shadow-xl" aria-hidden><Play size={24} fill="currentColor" className="ml-0.5" /></span>
                  <span className="absolute bottom-3 right-3 rounded-md bg-black/75 px-2 py-1 text-[11px] font-semibold text-white">{v.lang}</span>
                </span>
                <span className="block p-5">
                  <span className="text-[11px] font-mono font-bold tracking-[0.14em] uppercase text-primary">XEnergy</span>
                  <span className="block text-[17px] font-bold leading-snug text-foreground mt-2">{v.title}</span>
                  <span className="block text-[14px] leading-relaxed text-muted-foreground mt-2">{v.desc}</span>
                  <span className="block text-[14px] font-semibold text-primary mt-4">Watch on YouTube</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
