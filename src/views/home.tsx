import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { homeContent } from "@/content/home";
import { portfolio } from "@/content/portfolio";
import { credibility } from "@/content/credibility";
import Reveal from "@/components/fx/Reveal";
import SystemDiagram from "@/components/fx/SystemDiagram";
import TwinScene from "@/components/fx/TwinScene";
import FlowDivider from "@/components/fx/FlowDivider";
import SpotCard from "@/components/fx/SpotCard";
import { Sparkline, TwinBox, MiniGraph, CityDots, Waveform, BarsMini } from "@/components/fx/mini";

const tileVisuals = [TwinBox, Sparkline, MiniGraph, CityDots, Waveform, BarsMini];
const tileSpans = ["lg:col-span-2", "", "", "lg:col-span-2", "", "lg:col-span-2"];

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
  const { hero, trackRecord, capabilities, marquee, gallery, skills, problem, work, howWeWork, finalCta } = homeContent;
  const [leadProject, ...supportingProjects] = portfolio;
  const { partners } = credibility;

  return (
    <>
      {/* Hero: the company first, vibrant light wash, capability chips as the visual */}
      <section
        className="hero-vivid relative overflow-hidden pt-[calc(var(--site-nav-height)+2.5rem)] pb-20 md:pb-24"
        aria-label="Phaarvai: AI for good"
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

          <ul className="flex flex-wrap gap-2.5 mt-12 mb-14" aria-label="Our capability areas">
            {capabilities.items.map((item) => (
              <li
                key={item.title}
                className="inline-flex items-center gap-2 bg-white/80 border border-border rounded-full pl-3 pr-4 py-2 text-sm font-semibold text-foreground shadow-sm"
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: item.accent }}
                  aria-hidden
                />
                {item.title}
              </li>
            ))}
          </ul>

          <Reveal>
            <TwinScene />
          </Reveal>
        </div>
      </section>

      {/* Marquee proof strip: what the work covers, pauseable on hover */}
      <div className="fx-marquee border-b border-border py-4 bg-white/60" aria-hidden>
        <div className="fx-marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0">
              {marquee.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="inline-flex items-center gap-3 px-6 text-sm font-semibold tracking-wide text-muted-foreground whitespace-nowrap"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Track record: the founder's numbers, framed as founder experience */}
      <section className="section-y border-b border-border" aria-label="The experience behind Phaarvai">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-2xl mb-10">
            <SectionLabel>{trackRecord.label}</SectionLabel>
            <h2 className="heading-section mb-4">{trackRecord.title}</h2>
          </div>
          <div className="max-w-3xl">
            <p className="text-2xl font-extrabold tracking-tight text-foreground">{trackRecord.name}</p>
            <p className="text-[15px] font-semibold text-primary mb-5">{trackRecord.role}</p>
            <p className="text-lead mb-7">{trackRecord.bio}</p>
            <ul className="flex flex-wrap gap-2.5 mb-8" aria-label="Founder credentials">
              {trackRecord.credentials.map((credential) => (
                <li
                  key={credential}
                  className="bg-primary/[0.06] border border-primary/20 rounded-full px-4 py-2 text-sm font-semibold text-foreground"
                >
                  {credential}
                </li>
              ))}
            </ul>
            <p className="text-[15px] text-muted-foreground">{trackRecord.note}</p>
          </div>
        </div>
      </section>

      {/* One core: the animated system diagram */}
      <section className="section-y border-b border-border bg-blueprint" aria-label="One core under every product">
        <div className="container mx-auto px-6 md:px-12">
          <div className="section-header max-w-2xl">
            <SectionLabel>How it connects</SectionLabel>
            <h2 className="heading-section mb-4">Built on one core, by design</h2>
            <p className="text-lead">
              We are building Phaarvai's products on one shared design: sensors, buildings,
              machines, documents and city data flow into a verified, privacy-first AI core,
              and come back out as decisions people can act on.
            </p>
          </div>
          <Reveal>
            <SystemDiagram />
          </Reveal>
        </div>
      </section>

      {/* What we do: six capability areas, each with its stated basis */}
      <section id="capabilities" className="section-y section-alt border-b border-border scroll-mt-20" aria-label="What we do">
        <div className="container mx-auto px-6 md:px-12">
          <div className="section-header max-w-2xl">
            <SectionLabel>{capabilities.label}</SectionLabel>
            <h2 className="heading-section mb-4">{capabilities.title}</h2>
            <p className="text-lead">{capabilities.intro}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {capabilities.items.map((item, idx) => {
              const Visual = tileVisuals[idx];
              return (
                <Reveal key={item.title} delay={idx * 70} className={tileSpans[idx]}>
                  <article
                    className="bg-card border border-border rounded-xl card-pad-sm card-hover flex flex-col h-full overflow-hidden min-w-0"
                    style={{ borderTop: `4px solid ${item.accent}` }}
                  >
                    <div className="mb-4 opacity-90 w-full overflow-hidden [&>svg]:w-full [&>svg]:h-auto [&>svg]:max-w-[300px]">
                      <Visual color={item.accent} />
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
                    <p className="text-[15px] text-muted-foreground mb-5">{item.line}</p>
                    <p className="text-[13px] text-muted-foreground border-t border-border pt-4 mt-auto">
                      {item.basis}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* From the field: real photography, credited, in a mosaic */}
      <section className="section-y border-b border-border" aria-label="From the field">
        <div className="container mx-auto px-6 md:px-12">
          <div className="section-header max-w-2xl">
            <SectionLabel>{gallery.label}</SectionLabel>
            <h2 className="heading-section mb-4">{gallery.title}</h2>
            <p className="text-lead">{gallery.intro}</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {gallery.items.map((item, idx) => (
              <Reveal key={item.src} delay={idx * 70} className={item.span}>
                <figure className="group relative overflow-hidden rounded-xl border border-border h-64 lg:h-80">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-5 pt-14">
                    <figcaption className="text-white font-semibold text-[15px] leading-snug">
                      {item.caption}
                    </figcaption>
                    <p className="text-white/70 text-xs mt-1">{item.credit}</p>
                  </div>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* The skillset: spotlight cards, content visible without hover */}
      <section className="section-y section-alt border-b border-border" aria-label="The skillset behind the work">
        <div className="container mx-auto px-6 md:px-12">
          <div className="section-header max-w-2xl">
            <SectionLabel>{skills.label}</SectionLabel>
            <h2 className="heading-section mb-4">{skills.title}</h2>
            <p className="text-lead">{skills.intro}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {skills.groups.map((group, idx) => (
              <Reveal key={group.title} delay={idx * 70}>
                <SpotCard
                  accent={group.accent}
                  className="bg-card border border-border rounded-xl card-pad-sm h-full overflow-hidden"
                >
                  <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: group.accent }}
                      aria-hidden
                    />
                    {group.title}
                  </h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="text-[13px] font-medium text-foreground bg-muted/70 border border-border rounded-full px-3 py-1.5"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </SpotCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FlowDivider color="#0E7C86" />

      {/* Our products: one section of the company, not the whole story */}
      <section id="products" className="section-y border-b border-border scroll-mt-20" aria-label="Our products">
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

      {/* Why we exist: the people, at human level */}
      <section className="section-y section-alt border-b border-border bg-blueprint" aria-label="Why we exist">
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

      {/* How we work: three principles */}
      <section className="section-y border-b border-border" aria-label="How we work">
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

      {/* Programmes and recognition: a bold badge band, each badge labelled precisely */}
      <section className="section-y" aria-label="Programmes and recognition">
        <div className="container mx-auto px-6 md:px-12">
          <SectionLabel>Programmes and recognition</SectionLabel>
          <div className="flex flex-wrap items-stretch gap-4 mb-5">
            {partners.items.map((partner) => (
              <div
                key={partner.name}
                className="flex flex-col justify-center bg-card border border-border rounded-xl px-6 py-4 shadow-sm"
              >
                <span className="text-lg md:text-xl font-extrabold tracking-tight text-foreground">
                  {partner.name}
                </span>
                <span className="text-[13px] font-medium text-muted-foreground mt-0.5">
                  {partner.name === "NVIDIA Inception" ? "Programme member" : "Programme support, including cloud credits"}
                </span>
              </div>
            ))}
            <div className="flex flex-col justify-center bg-card border border-border rounded-xl px-6 py-4 shadow-sm">
              <span className="text-lg md:text-xl font-extrabold tracking-tight text-foreground">
                DPIIT · Startup India
              </span>
              <span className="text-[13px] font-medium text-muted-foreground mt-0.5">Recognised startup</span>
            </div>
            <div className="flex flex-col justify-center bg-card border border-border rounded-xl px-6 py-4 shadow-sm">
              <span className="text-lg md:text-xl font-extrabold tracking-tight text-foreground">
                StartupTN
              </span>
              <span className="text-[13px] font-medium text-muted-foreground mt-0.5">Registered startup</span>
            </div>
          </div>
          <p className="text-[13px] font-medium text-muted-foreground">
            Phaarvai Technologies Private Limited, Chennai, Tamil Nadu, India · DPIIT recognition DIPP288684
          </p>
        </div>
      </section>

      <FlowDivider color="#1F9D66" />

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
