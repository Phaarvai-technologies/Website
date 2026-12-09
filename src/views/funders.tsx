import Link from "next/link";
import { ArrowRight, CheckCircle2, MinusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/PageHeader";
import { fundersContent } from "@/content/funders";
import { credibility } from "@/content/credibility";

export default function Funders() {
  const { header, whoWeAre, mission, building, categories, proof, seeking, working, cta } =
    fundersContent;
  const { partners } = credibility;

  return (
    <article className="page-shell bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <PageHeader label={header.label} title={header.title} description={header.description} />

        {/* Who we are: locked description plus the fact sheet */}
        <section aria-label="Who we are" className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16">
            <div>
              <h2 className="heading-section mb-5">{whoWeAre.title}</h2>
              <p className="text-lead text-prose">{whoWeAre.description}</p>
            </div>
            <dl className="bg-card border border-border rounded-xl card-pad-sm h-fit">
              {whoWeAre.facts.map((fact, idx) => (
                <div key={fact.label} className={`py-3.5 ${idx > 0 ? "border-t border-border" : "pt-0"}`}>
                  <dt className="text-[12px] font-semibold uppercase tracking-[0.1em] text-muted-foreground mb-1">
                    {fact.label}
                  </dt>
                  <dd className="text-[15px] text-foreground">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Mission */}
        <section aria-label="Why this matters" className="max-w-3xl mb-20">
          <h2 className="heading-section mb-6">{mission.title}</h2>
          {mission.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 32)} className="text-lead text-prose">
              {paragraph}
            </p>
          ))}
        </section>

        {/* What we are building */}
        <section aria-label="What we are building" className="mb-20">
          <h2 className="heading-section mb-8">{building.title}</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {building.items.map((item) => (
              <article key={item.title} className="bg-card border border-border rounded-xl card-pad-sm card-hover">
                <h3 className="text-base font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-[15px] text-muted-foreground">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Funding categories: what funders fund, what we bring, our stage */}
        <section aria-label="The funding we fit, by category" className="mb-20">
          <div className="max-w-3xl mb-10">
            <h2 className="heading-section mb-4">{categories.title}</h2>
            <p className="text-lead">{categories.intro}</p>
          </div>
          <div>
            {categories.items.map((category, idx) => (
              <article key={category.title} className={`py-8 ${idx > 0 ? "border-t border-border" : "pt-0"}`}>
                <h3 className="text-xl font-bold tracking-tight text-foreground mb-5">{category.title}</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <h4 className="label-mono mb-2">What funders fund</h4>
                    <p className="text-[15px] text-muted-foreground">{category.fundersFund}</p>
                  </div>
                  <div>
                    <h4 className="label-mono mb-2">What Phaarvai brings</h4>
                    <p className="text-[15px] text-muted-foreground">{category.weBring}</p>
                  </div>
                  <div>
                    <h4 className="label-mono mb-2">Our stage</h4>
                    <p className="text-[15px] text-muted-foreground">{category.stage}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Proof, honestly labelled */}
        <section aria-label="Proof, honestly labelled" className="mb-20">
          <h2 className="heading-section mb-8">{proof.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <article className="bg-card border border-border rounded-xl card-pad-sm">
              <h3 className="text-base font-bold text-foreground mb-4">{proof.existsTitle}</h3>
              <ul className="flex flex-col gap-3.5">
                {proof.exists.map((item) => (
                  <li key={item.slice(0, 32)} className="flex items-start gap-2.5 text-[15px] text-foreground/85">
                    <CheckCircle2 size={18} className="text-primary shrink-0 mt-0.5" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
            <article className="bg-muted border border-border rounded-xl card-pad-sm">
              <h3 className="text-base font-bold text-foreground mb-4">{proof.notYetTitle}</h3>
              <ul className="flex flex-col gap-3.5">
                {proof.notYet.map((item) => (
                  <li key={item.slice(0, 32)} className="flex items-start gap-2.5 text-[15px] text-foreground/85">
                    <MinusCircle size={18} className="text-muted-foreground shrink-0 mt-0.5" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        {/* What we are asking for */}
        <section aria-label="What we are asking for" className="mb-20">
          <h2 className="heading-section mb-8">{seeking.title}</h2>
          <div className="max-w-3xl flex flex-col gap-5">
            {seeking.points.map((point) => (
              <p key={point.slice(0, 32)} className="text-muted-foreground border-l-2 border-primary/50 pl-5">
                {point}
              </p>
            ))}
          </div>
        </section>

        {/* Partners and supporters */}
        <section aria-label="Partners and supporters" className="mb-20">
          <span className="label-mono mb-4 block">{partners.label}</span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
            {partners.items.map((partner) => (
              <article key={partner.name} className="bg-card border border-border rounded-xl card-pad-sm">
                <h3 className="text-base font-bold text-foreground mb-1.5">{partner.name}</h3>
                <p className="text-[15px] text-muted-foreground">{partner.detail}</p>
              </article>
            ))}
          </div>
          <p className="text-[15px] text-muted-foreground max-w-3xl">{partners.platformsLine}</p>
        </section>

        {/* How we work with funders */}
        <section aria-label="How we work with funders and partners" className="mb-20">
          <h2 className="heading-section mb-8">{working.title}</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {working.points.map((point) => (
              <li key={point.slice(0, 32)} className="flex items-start gap-3 bg-card border border-border rounded-xl card-pad-sm">
                <CheckCircle2 size={20} className="text-primary shrink-0 mt-0.5" aria-hidden />
                <span className="text-[15px] text-foreground/85">{point}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-label="Contact" className="text-center max-w-2xl mx-auto pb-4">
          <h2 className="heading-section mb-4">{cta.title}</h2>
          <p className="text-lead mb-9">{cta.description}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href={cta.primary.href}>
              <Button size="lg" className="h-12 px-8 font-semibold gap-2">
                {cta.primary.label}
                <ArrowRight size={16} aria-hidden />
              </Button>
            </Link>
            <Link href={cta.secondary.href}>
              <Button size="lg" variant="outline" className="h-12 px-8 font-semibold">
                {cta.secondary.label}
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </article>
  );
}
