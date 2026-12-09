import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CapabilityGraph } from "@/components/CapabilityGraph";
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
  const { hero, problem, aims, work, howWeWork, finalCta } = homeContent;
  const [leadProject, ...supportingProjects] = portfolio;
  const { experience, partners, registrations } = credibility;

  return (
    <>
      {/* Hero: the mission first, human-led; the capability graph sits below as a motif */}
      <section
        className="relative overflow-hidden bg-background pt-[calc(var(--site-nav-height)+2.5rem)] pb-20 md:pb-28"
        aria-label="Our mission"
      >
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-3xl">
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

          <figure className="w-full mt-14 md:mt-20">
            <div className="bg-card border border-border rounded-xl p-4 sm:p-6 overflow-x-auto">
              <CapabilityGraph className="w-full min-w-[420px] h-auto" />
            </div>
            <figcaption className="text-[13px] text-muted-foreground mt-3 max-w-2xl">
              {hero.graphCaption}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* The problem, at human level: editorial rows, not cards */}
      <section className="section-y section-alt border-y border-border" aria-label="Why we exist">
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

      {/* What we are working toward: aims framed as commitments, with how progress will be measured */}
      <section className="section-y" aria-label="What we are working toward">
        <div className="container mx-auto px-6 md:px-12">
          <div className="section-header max-w-2xl">
            <SectionLabel>{aims.label}</SectionLabel>
            <h2 className="heading-section mb-4">{aims.title}</h2>
            <p className="text-lead">{aims.intro}</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {aims.items.map((aim, idx) => (
              <article key={aim.title} className="bg-card border border-border rounded-xl card-pad-sm card-hover flex flex-col">
                <span className="label-mono mb-3 block" aria-hidden>
                  Aim {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="text-lg font-bold text-foreground mb-2">{aim.title}</h3>
                <p className="text-[15px] text-muted-foreground mb-5">{aim.statement}</p>
                <p className="text-[13px] text-muted-foreground border-t border-border pt-4 mt-auto">
                  {aim.measure}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Our work: lead product wide, supporting projects grouped, honest stage labels */}
      <section className="section-y section-alt border-y border-border" aria-label="Our work">
        <div className="container mx-auto px-6 md:px-12">
          <div className="section-header max-w-2xl">
            <SectionLabel>{work.label}</SectionLabel>
            <h2 className="heading-section mb-4">{work.title}</h2>
            <p className="text-lead">{work.intro}</p>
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
              <article
                key={project.id}
                id={project.id === "viveka" ? "viveka" : undefined}
                className="bg-card border border-border rounded-xl card-pad-sm card-hover scroll-mt-28"
              >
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

      {/* How we work: three principles */}
      <section className="section-y" aria-label="How we work">
        <div className="container mx-auto px-6 md:px-12">
          <div className="section-header max-w-2xl">
            <SectionLabel>{howWeWork.label}</SectionLabel>
            <h2 className="heading-section mb-4">{howWeWork.title}</h2>
            <p className="text-lead">{howWeWork.intro}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-9">
            {howWeWork.principles.map((principle) => (
              <article key={principle.title} className="border-t-2 border-primary/60 pt-5">
                <h3 className="text-base font-bold text-foreground mb-1.5">{principle.title}</h3>
                <p className="text-[15px] text-muted-foreground">{principle.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Built on experience: founder credibility */}
      <section className="section-y section-alt border-y border-border" aria-label="Built on experience">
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
          <p className="text-[15px] text-muted-foreground max-w-3xl">{experience.note}</p>
        </div>
      </section>

      {/* Partners and supporters: low on the page, same honest content as About */}
      <section className="section-y" aria-label="Partners and supporters">
        <div className="container mx-auto px-6 md:px-12">
          <SectionLabel>{partners.label}</SectionLabel>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6 max-w-4xl">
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
      </section>

      {/* Closing invitation */}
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
