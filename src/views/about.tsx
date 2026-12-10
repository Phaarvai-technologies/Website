import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/PageHeader";
import { aboutContent } from "@/content/about";
import { credibility } from "@/content/credibility";
import { teamContent } from "@/content/team";

function SectionLabel({ children }: { children: string }) {
  return <span className="label-mono mb-4 block">{children}</span>;
}

export default function About() {
  const {
    header,
    visionMission,
    whoWeAre,
    problem,
    build,
    capabilities,
    approach,
    values,
    team,
    whereWeAre,
    governance,
    partners,
    cta,
  } = aboutContent;
  const { experience } = credibility;

  return (
    <article className="page-shell bg-background">
      <div className="container mx-auto px-6 md:px-12">
        {/* Mission first */}
        <PageHeader label={header.label} title={header.mission} description={header.intro} />

        {/* Vision and mission */}
        <section aria-label="Vision and mission" className="mb-16 md:mb-20">
          <SectionLabel>{visionMission.label}</SectionLabel>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-7">
            {[visionMission.vision, visionMission.mission].map((item) => (
              <article
                key={item.title}
                className="bg-card border-2 border-primary/40 rounded-xl card-pad"
              >
                <h2 className="text-xl font-bold text-foreground mb-3">{item.title}</h2>
                <p className="text-muted-foreground">{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Who we are */}
        <section aria-label="Who we are" className="mb-16 md:mb-20 max-w-3xl">
          <SectionLabel>{whoWeAre.label}</SectionLabel>
          <h2 className="heading-section mb-6">{whoWeAre.title}</h2>
          {whoWeAre.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="text-lead text-prose mb-5 last:mb-0">
              {paragraph}
            </p>
          ))}
        </section>

        {/* The problem */}
        <section aria-label="Why we exist" className="mb-16 md:mb-20 max-w-3xl">
          <SectionLabel>{problem.label}</SectionLabel>
          <h2 className="heading-section mb-6">{problem.title}</h2>
          {problem.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="text-lead text-prose mb-5 last:mb-0">
              {paragraph}
            </p>
          ))}
        </section>

        {/* What we build */}
        <section aria-label="What we build" className="mb-16 md:mb-20">
          <div className="max-w-3xl mb-10">
            <SectionLabel>{build.label}</SectionLabel>
            <h2 className="heading-section mb-4">{build.title}</h2>
            <p className="text-lead text-prose">{build.intro}</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-7 mb-8">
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

        {/* Capabilities and domains */}
        <section aria-label="Capabilities and domains" className="mb-16 md:mb-20">
          <div className="max-w-3xl mb-10">
            <SectionLabel>{capabilities.label}</SectionLabel>
            <h2 className="heading-section mb-4">{capabilities.title}</h2>
            <p className="text-lead text-prose">{capabilities.intro}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-7">
            {capabilities.items.map((item) => (
              <article key={item.title} className="border-t-2 border-primary/60 pt-4">
                <h3 className="font-bold text-foreground mb-1.5">{item.title}</h3>
                <p className="text-[15px] text-muted-foreground">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Our approach: verified, not self-declared */}
        <section aria-label="Our approach" className="mb-16 md:mb-20">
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

        {/* Values */}
        <section aria-label="Our values" className="mb-16 md:mb-20">
          <SectionLabel>{values.label}</SectionLabel>
          <h2 className="heading-section mb-8">{values.title}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {values.items.map((item) => (
              <article key={item.title} className="bg-card border border-border rounded-xl card-pad-sm card-hover">
                <h3 className="font-bold text-foreground mb-1.5">{item.title}</h3>
                <p className="text-[15px] text-muted-foreground">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Team preview */}
        <section aria-label="Our team" className="mb-16 md:mb-20">
          <div className="max-w-3xl mb-8">
            <SectionLabel>{team.label}</SectionLabel>
            <h2 className="heading-section mb-4">{team.title}</h2>
            <p className="text-lead text-prose">{team.intro}</p>
          </div>
          <ul className="grid grid-cols-2 sm:grid-cols-4 gap-5 mb-6">
            {teamContent.members.map((member) => (
              <li key={member.id}>
                <Link href="/team" className="group block">
                  <span className="block overflow-hidden rounded-xl border border-border bg-muted h-36 sm:h-40 mb-3">
                    {member.photo ? (
                      <img
                        src={member.photo}
                        alt={member.name}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <span className="flex h-full items-center justify-center text-3xl font-bold text-primary/40">
                        {member.initials}
                      </span>
                    )}
                  </span>
                  <span className="block font-bold text-foreground leading-snug group-hover:text-primary">
                    {member.name}
                  </span>
                  <span className="block text-[13px] text-muted-foreground leading-snug">
                    {member.role}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={team.link.href}
            className="inline-flex items-center gap-1.5 min-h-11 text-[15px] font-semibold text-primary hover:underline underline-offset-4"
          >
            {team.link.label}
            <ArrowRight size={15} aria-hidden />
          </Link>
        </section>

        {/* Founder and team credibility: built on experience */}
        <section aria-label="Built on experience" className="mb-16 md:mb-20">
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
        <section aria-label="Where we are" className="mb-16 md:mb-20 max-w-3xl">
          <SectionLabel>{whereWeAre.label}</SectionLabel>
          <h2 className="heading-section mb-6">{whereWeAre.title}</h2>
          {whereWeAre.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="text-lead text-prose mb-5 last:mb-0">
              {paragraph}
            </p>
          ))}
        </section>

        {/* Governance and identity */}
        <section aria-label="Governance and identity" className="mb-16 md:mb-20">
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
        <section aria-label="Partners and supporters" className="mb-16 md:mb-20">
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
