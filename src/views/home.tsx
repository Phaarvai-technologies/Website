import Link from "next/link";
import { ArrowRight, BadgeCheck, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CapabilityGraph } from "@/components/CapabilityGraph";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { homeContent } from "@/content/home";
import { portfolio } from "@/content/portfolio";
import { credibility } from "@/content/credibility";

function SectionLabel({ children }: { children: string }) {
  return <span className="label-mono mb-4 block">{children}</span>;
}

function MaturityBadge({ label }: { label: string }) {
  return (
    <span className="inline-block text-[11px] font-mono font-medium tracking-[0.12em] uppercase text-primary bg-primary/[0.08] border border-primary/20 px-2.5 py-1 rounded-full">
      {label}
    </span>
  );
}

export default function Home() {
  const { hero, problem, xfactory, viveka, verification, pilot, faq, finalCta } =
    homeContent;
  const [leadProject, ...supportingProjects] = portfolio;
  const { experience, partners, registrations } = credibility;

  return (
    <>
      {/* Hero: XFactory first, light, the living capability graph */}
      <section
        className="relative overflow-hidden bg-background pt-[calc(var(--site-nav-height)+2.5rem)] pb-20 md:pb-28"
        aria-label="XFactory"
      >
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.05fr] gap-12 lg:gap-16 items-center">
            <div className="max-w-xl">
              <SectionLabel>{hero.label}</SectionLabel>
              <h1 className="heading-hero mb-6">{hero.headline}</h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-9">
                {hero.subheadline}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-7">
                <Link href={hero.ctaPrimary.href} className="sm:shrink-0">
                  <Button size="lg" className="hero-cta-primary w-full sm:w-auto gap-2">
                    {hero.ctaPrimary.label}
                    <ArrowRight size={18} aria-hidden />
                  </Button>
                </Link>
                <Link href={hero.ctaSecondary.href} className="sm:shrink-0">
                  <Button size="lg" variant="outline" className="hero-cta-secondary w-full sm:w-auto">
                    {hero.ctaSecondary.label}
                  </Button>
                </Link>
              </div>
              <p className="flex items-start gap-2 text-[15px] text-muted-foreground">
                <CheckCircle2 size={18} className="text-primary shrink-0 mt-0.5" aria-hidden />
                <span>{hero.note}</span>
              </p>
            </div>

            <figure className="w-full">
              <div className="bg-card border border-border rounded-xl p-4 sm:p-6 overflow-x-auto">
                <CapabilityGraph className="w-full min-w-[420px] h-auto" />
              </div>
              <figcaption className="text-[13px] text-muted-foreground mt-3">
                A capability graph: machines on the left, a new requirement on
                the right, matched only where capability is verified.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Problem: editorial rows, not cards */}
      <section className="section-y section-alt border-y border-border" aria-label="The problem">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-20">
            <div>
              <SectionLabel>{problem.label}</SectionLabel>
              <h2 className="heading-section mb-4">{problem.title}</h2>
              <p className="text-lead">{problem.intro}</p>
            </div>
            <div>
              {problem.points.map((point, idx) => (
                <article
                  key={point.title}
                  className={`py-7 ${idx === 0 ? "pt-0 lg:pt-7" : "border-t border-border"}`}
                >
                  <div className="flex gap-5">
                    <span className="text-3xl font-extrabold tracking-tight text-primary/70 stat-number" aria-hidden>
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-foreground mb-1.5">{point.title}</h3>
                      <p className="text-muted-foreground max-w-xl">{point.description}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* XFactory: points beside a sample capability record */}
      <section id="xfactory" className="section-y scroll-mt-24" aria-label="XFactory">
        <div className="container mx-auto px-6 md:px-12">
          <div className="section-header max-w-2xl">
            <SectionLabel>{xfactory.label}</SectionLabel>
            <h2 className="heading-section mb-4">{xfactory.title}</h2>
            <p className="text-lead">{xfactory.intro}</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-10 lg:gap-16 items-start">
            <div>
              {xfactory.points.map((point, idx) => (
                <article key={point.title} className={`py-6 ${idx > 0 ? "border-t border-border" : "pt-0"}`}>
                  <h3 className="text-lg font-bold text-foreground mb-1.5">{point.title}</h3>
                  <p className="text-muted-foreground max-w-xl">{point.description}</p>
                </article>
              ))}
              <Link
                href={xfactory.cta.href}
                className="inline-flex items-center gap-1.5 min-h-11 mt-2 text-base font-semibold text-primary hover:underline underline-offset-4"
              >
                {xfactory.cta.label}
                <ArrowRight size={17} aria-hidden />
              </Link>
            </div>

            {/* Sample capability record: illustrative product UI */}
            <figure className="bg-card border border-border rounded-xl overflow-hidden lg:sticky lg:top-28">
              <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-muted/60">
                <span className="text-sm font-semibold text-foreground">Capability record</span>
                <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-primary">
                  <BadgeCheck size={15} aria-hidden />
                  Verified
                </span>
              </div>
              <dl className="px-6 py-5 flex flex-col gap-4 text-[15px]">
                <div>
                  <dt className="text-muted-foreground text-[13px] uppercase tracking-wide mb-0.5">Machine</dt>
                  <dd className="font-semibold text-foreground">CNC Lathe</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground text-[13px] uppercase tracking-wide mb-0.5">Verified to do</dt>
                  <dd className="text-foreground">Turning, facing and threading, small and medium batches</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground text-[13px] uppercase tracking-wide mb-0.5">Spare capacity</dt>
                  <dd className="text-foreground">Shown only with the factory's agreement, and kept current</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground text-[13px] uppercase tracking-wide mb-0.5">How it was checked</dt>
                  <dd className="text-foreground">Guided walkthrough, nameplate read by computer vision, checked in person by our team</dd>
                </div>
              </dl>
              <figcaption className="px-6 py-3.5 border-t border-border text-[13px] text-muted-foreground">
                Illustrative record. A real one names the factory, with its agreement, and carries the check date.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Viveka */}
      <section id="viveka" className="section-y section-alt border-y border-border scroll-mt-24" aria-label="Viveka">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16">
            <div>
              <SectionLabel>{viveka.label}</SectionLabel>
              <h2 className="heading-section mb-4">{viveka.title}</h2>
              <p className="text-lead">{viveka.description}</p>
            </div>
            <ul className="flex flex-col justify-center gap-4">
              {viveka.points.map((point) => (
                <li key={point} className="flex items-start gap-3 bg-card border border-border rounded-xl card-pad-sm">
                  <CheckCircle2 size={20} className="text-primary shrink-0 mt-0.5" aria-hidden />
                  <span className="text-base font-medium text-foreground">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Portfolio: lead product wide, supporting projects grouped */}
      <section className="section-y" aria-label="The Phaarvai portfolio">
        <div className="container mx-auto px-6 md:px-12">
          <div className="section-header max-w-2xl">
            <SectionLabel>Portfolio</SectionLabel>
            <h2 className="heading-section mb-4">One lead product, a small portfolio behind it</h2>
            <p className="text-lead">
              Everything we build hangs off the verified capability record. Each
              project carries its honest stage: what is live, what is being
              validated, and what is still a concept.
            </p>
          </div>

          <article className="bg-card border-2 border-primary/50 rounded-xl card-pad mb-6">
            <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-6 items-start">
              <div>
                <MaturityBadge label={leadProject.maturity} />
                <h3 className="text-2xl font-bold tracking-tight text-foreground mt-4 mb-2">{leadProject.name}</h3>
                <p className="text-lg font-medium text-foreground mb-2">{leadProject.summary}</p>
                <p className="text-muted-foreground max-w-xl">{leadProject.description}</p>
              </div>
              <div className="lg:justify-self-end">
                <Link
                  href={leadProject.href}
                  className="inline-flex items-center gap-1.5 min-h-11 text-base font-semibold text-primary hover:underline underline-offset-4"
                >
                  {leadProject.linkLabel}
                  <ArrowRight size={17} aria-hidden />
                </Link>
              </div>
            </div>
          </article>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {supportingProjects.map((project) => (
              <article key={project.id} className="bg-card border border-border rounded-xl card-pad-sm card-hover">
                <MaturityBadge label={project.maturity} />
                <h3 className="text-lg font-bold text-foreground mt-3.5 mb-1.5">{project.name}</h3>
                <p className="font-medium text-foreground mb-2">{project.summary}</p>
                <p className="text-[15px] text-muted-foreground mb-4">{project.description}</p>
                <Link
                  href={project.href}
                  className="inline-flex items-center gap-1.5 min-h-11 text-[15px] font-semibold text-primary hover:underline underline-offset-4"
                >
                  {project.linkLabel}
                  <ArrowRight size={15} aria-hidden />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Verification: numbered timeline rows */}
      <section id="verification" className="section-y section-alt border-y border-border scroll-mt-24" aria-label="How verification works">
        <div className="container mx-auto px-6 md:px-12">
          <div className="section-header max-w-2xl">
            <SectionLabel>{verification.label}</SectionLabel>
            <h2 className="heading-section mb-4">{verification.title}</h2>
            <p className="text-lead">{verification.intro}</p>
          </div>
          <ol className="list-none max-w-4xl">
            {verification.steps.map((step, idx) => (
              <li key={step.title} className={`relative pl-16 sm:pl-20 py-7 ${idx > 0 ? "border-t border-border" : "pt-0"}`}>
                <span
                  className="absolute left-0 top-7 sm:top-7 flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground text-base font-bold stat-number"
                  aria-hidden
                >
                  {idx + 1}
                </span>
                <h3 className="text-lg font-bold text-foreground mb-1.5">{step.title}</h3>
                <p className="text-muted-foreground max-w-2xl">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Pilot: intro and CTA beside checklist rows */}
      <section className="section-y" aria-label="Pilots">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-10 lg:gap-16">
            <div>
              <SectionLabel>{pilot.label}</SectionLabel>
              <h2 className="heading-section mb-4">{pilot.title}</h2>
              <p className="text-lead mb-9">{pilot.intro}</p>
              <Link href={pilot.cta.href}>
                <Button size="lg" className="h-12 px-8 font-semibold gap-2">
                  {pilot.cta.label}
                  <ArrowRight size={16} aria-hidden />
                </Button>
              </Link>
            </div>
            <div>
              {pilot.points.map((point, idx) => (
                <article key={point.title} className={`py-6 ${idx > 0 ? "border-t border-border" : "pt-0 lg:pt-6"}`}>
                  <h3 className="text-base font-bold text-foreground mb-1.5">{point.title}</h3>
                  <p className="text-[15px] text-muted-foreground max-w-xl">{point.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Credibility: founder experience, partners, registrations */}
      <section className="section-y section-alt border-y border-border" aria-label="Credibility">
        <div className="container mx-auto px-6 md:px-12">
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
          <p className="text-[15px] text-muted-foreground max-w-3xl mb-16">{experience.note}</p>

          <div className="border-t border-border pt-10">
            <SectionLabel>{partners.label}</SectionLabel>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
              {partners.items.map((partner) => (
                <article key={partner.name} className="bg-card border border-border rounded-xl card-pad-sm">
                  <h3 className="text-base font-bold text-foreground mb-1.5">{partner.name}</h3>
                  <p className="text-[15px] text-muted-foreground">{partner.detail}</p>
                </article>
              ))}
            </div>
            <p className="text-[15px] text-muted-foreground max-w-3xl mb-8">{partners.platformsLine}</p>
            <ul className="flex flex-col gap-1.5" aria-label="Registrations">
              {registrations.items.map((item) => (
                <li key={item} className="text-[13px] font-medium text-muted-foreground">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-y" aria-label="Frequently asked questions">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-10">
            <div>
              <SectionLabel>{faq.label}</SectionLabel>
              <h2 className="heading-section">{faq.title}</h2>
            </div>
            <FaqAccordion items={faq.items} />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-y section-cta border-t border-border" aria-label="Contact">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="heading-section mb-5">{finalCta.title}</h2>
            <p className="text-lead mb-10 max-w-2xl mx-auto">{finalCta.description}</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href={finalCta.primary.href}>
                <Button size="lg" className="h-12 px-8 font-semibold gap-2">
                  {finalCta.primary.label}
                  <ArrowRight size={16} aria-hidden />
                </Button>
              </Link>
              <Link href={finalCta.secondary.href}>
                <Button size="lg" variant="outline" className="h-12 px-8 font-semibold">
                  {finalCta.secondary.label}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
