import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/PageHeader";
import { aboutContent } from "@/content/about";
import { credibility } from "@/content/credibility";

function SectionLabel({ children }: { children: string }) {
  return <span className="label-mono mb-4 block">{children}</span>;
}

export default function About() {
  const { header, problem, build, approach, whereWeAre, governance, partners, cta } =
    aboutContent;
  const { experience } = credibility;

  return (
    <article className="page-shell bg-background">
      <div className="container mx-auto px-6 md:px-12">
        {/* Mission first */}
        <PageHeader label={header.label} title={header.mission} description={header.intro} />

        {/* The problem */}
        <section aria-label="Why we exist" className="mb-20 md:mb-24 max-w-3xl">
          <SectionLabel>{problem.label}</SectionLabel>
          <h2 className="heading-section mb-6">{problem.title}</h2>
          {problem.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="text-lead text-prose mb-5 last:mb-0">
              {paragraph}
            </p>
          ))}
        </section>

        {/* What we build */}
        <section aria-label="What we build" className="mb-20 md:mb-24">
          <div className="max-w-3xl mb-10">
            <SectionLabel>{build.label}</SectionLabel>
            <h2 className="heading-section mb-4">{build.title}</h2>
            <p className="text-lead text-prose">{build.intro}</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-7 mb-8">
            {build.items.map((item) => (
              <article
                key={item.title}
                className="bg-card border border-border rounded-xl card-pad card-hover"
              >
                <h3 className="text-xl font-bold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground mb-6">{item.description}</p>
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 min-h-11 text-[15px] font-semibold text-primary hover:underline underline-offset-4"
                >
                  {item.linkLabel}
                  <ArrowRight size={15} aria-hidden />
                </Link>
              </article>
            ))}
          </div>
          <p className="text-muted-foreground max-w-3xl mb-4">{build.portfolio}</p>
          <Link
            href={build.portfolioLink.href}
            className="inline-flex items-center gap-1.5 min-h-11 text-[15px] font-semibold text-primary hover:underline underline-offset-4"
          >
            {build.portfolioLink.label}
            <ArrowRight size={15} aria-hidden />
          </Link>
        </section>

        {/* Our approach: verified, not self-declared */}
        <section aria-label="Our approach" className="mb-20 md:mb-24">
          <div className="max-w-3xl mb-10">
            <SectionLabel>{approach.label}</SectionLabel>
            <h2 className="heading-section mb-4">{approach.title}</h2>
            <p className="text-lead text-prose">{approach.intro}</p>
          </div>
          <ol className="list-none max-w-4xl">
            {approach.steps.map((step, idx) => (
              <li
                key={step.title}
                className={`relative pl-16 sm:pl-20 py-7 ${idx > 0 ? "border-t border-border" : "pt-0"}`}
              >
                <span
                  className="absolute left-0 top-7 flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground text-base font-bold stat-number"
                  aria-hidden
                >
                  {idx + 1}
                </span>
                <h3 className="text-lg font-bold text-foreground mb-1.5">{step.title}</h3>
                <p className="text-muted-foreground max-w-2xl">{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Founder and team credibility: built on experience */}
        <section aria-label="Built on experience" className="mb-20 md:mb-24">
          <div className="max-w-2xl mb-10">
            <SectionLabel>{experience.label}</SectionLabel>
            <h2 className="heading-section mb-4">{experience.title}</h2>
            <p className="text-lead">{experience.intro}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-9 mb-9">
            {experience.areas.map((area) => (
              <article key={area.title} className="border-t-2 border-primary/60 pt-5">
                <h3 className="text-base font-bold text-foreground mb-1.5">{area.title}</h3>
                <p className="text-[15px] text-muted-foreground">{area.description}</p>
              </article>
            ))}
          </div>
          <p className="text-[15px] text-muted-foreground max-w-3xl">{experience.note}</p>
        </section>

        {/* Where we are: honest stage, pilot ground as plan */}
        <section aria-label="Where we are" className="mb-20 md:mb-24 max-w-3xl">
          <SectionLabel>{whereWeAre.label}</SectionLabel>
          <h2 className="heading-section mb-6">{whereWeAre.title}</h2>
          {whereWeAre.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="text-lead text-prose mb-5 last:mb-0">
              {paragraph}
            </p>
          ))}
        </section>

        {/* Governance and identity */}
        <section aria-label="Governance and identity" className="mb-20 md:mb-24">
          <SectionLabel>{governance.label}</SectionLabel>
          <h2 className="heading-section mb-8">{governance.title}</h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-7 max-w-4xl">
            {governance.facts.map((fact) => (
              <div key={fact.label} className="border-t border-border pt-4">
                <dt className="text-[13px] font-medium uppercase tracking-wide text-muted-foreground mb-1">
                  {fact.label}
                </dt>
                <dd className="text-[15px] font-medium text-foreground">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Partners and supporters: last, no CTA in this strip */}
        <section aria-label="Partners and supporters" className="mb-20 md:mb-24">
          <div className="border-t border-border pt-10 max-w-3xl">
            <SectionLabel>{partners.label}</SectionLabel>
            <h2 className="heading-section mb-4">{partners.title}</h2>
            <p className="text-lead text-prose">{partners.sentence}</p>
          </div>
        </section>

        {/* Contact CTA */}
        <section aria-label="Contact" className="text-center max-w-2xl mx-auto pb-4">
          <h2 className="heading-section mb-4">{cta.title}</h2>
          <p className="text-lead mb-9">{cta.description}</p>
          <Link href={cta.primary.href}>
            <Button size="lg" className="h-12 px-8 font-semibold gap-2">
              {cta.primary.label}
              <ArrowRight size={16} aria-hidden />
            </Button>
          </Link>
        </section>
      </div>
    </article>
  );
}
