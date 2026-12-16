import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { homeContent } from "@/content/home";
import { portfolio } from "@/content/portfolio";
import { credibility } from "@/content/credibility";
import { teamContent } from "@/content/team";
import Reveal from "@/components/fx/Reveal";
import TwinScene from "@/components/fx/TwinScene";
import CountUp from "@/components/fx/CountUp";
import FlowDivider from "@/components/fx/FlowDivider";
import { Testimonials } from "@/components/Testimonials";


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
  const { hero, verifiedStrip, doors, proofBar, visionMission, trackRecord, capabilities, marquee, gallery, problem, work, howWeWork, techBand, finalCta } = homeContent;
  const [leadProject, ...restProjects] = portfolio;
  const liveProjects = restProjects.filter((project) => project.id === "viveka");
  const labProjects = restProjects.filter((project) => project.id !== "viveka");
  const homeCapabilities = [capabilities.items[2], capabilities.items[4], capabilities.items[0]];
  const { partners } = credibility;

  return (
    <>
      {/* Hero: the company first, vibrant light wash, capability chips as the visual */}
      <section
        className="hero-vivid relative overflow-hidden pt-[calc(var(--site-nav-height)+1.5rem)] pb-12 md:pb-16"
        aria-label="Phaarvai: AI for good"
      >
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-3xl">
            <span className="label-mono mb-3 block">{hero.label}</span>
            <h1 className="heading-hero text-4xl sm:text-5xl lg:text-6xl mb-4">{hero.headline}</h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-6 max-w-2xl">
              {hero.subheadline}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mb-5">
              <Link href={hero.ctaPrimary.href} className="sm:shrink-0">
                <Button size="lg" className="hero-cta-primary h-12 w-full sm:w-auto gap-2">
                  {hero.ctaPrimary.label}
                  <ArrowRight size={18} aria-hidden />
                </Button>
              </Link>
              <Link href={hero.ctaSecondary.href} className="sm:shrink-0">
                <Button size="lg" variant="outline" className="hero-cta-secondary h-12 w-full sm:w-auto">
                  {hero.ctaSecondary.label}
                </Button>
              </Link>
            </div>
            <p className="flex items-start gap-2 text-[15px] text-muted-foreground">
              <CheckCircle2 size={18} className="text-primary shrink-0 mt-0.5" aria-hidden />
              <span>{hero.note}</span>
            </p>
          </div>

          <ul className="flex flex-wrap gap-2 mt-8 mb-8" aria-label="Our capability areas">
            {homeCapabilities.map((item) => (
              <li
                key={item.title}
                className="inline-flex items-center gap-2 bg-white/80 border border-border rounded-full pl-3 pr-3.5 py-1.5 text-[13px] font-semibold text-foreground shadow-sm"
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
            <div className="max-w-4xl">
              <TwinScene />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Verified strip: the trust line, directly under the hero */}
      <section className="border-b border-border bg-card" aria-label="Verified, not self-declared">
        <div className="container mx-auto px-6 md:px-12 py-6">
          <p className="flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-4 max-w-4xl">
            <span className="text-lg font-extrabold tracking-tight text-foreground shrink-0">
              {verifiedStrip.title}.
            </span>
            <span className="text-[15px] text-muted-foreground leading-relaxed">{verifiedStrip.body}</span>
          </p>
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

      {/* Vision and mission, compact */}
      <section className="border-b border-border py-10 md:py-12" aria-label="Vision and mission">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl">
            {[visionMission.vision, visionMission.mission].map((item) => (
              <article key={item.title} className="border-l-4 border-primary bg-card border-y border-r border-border rounded-r-xl px-5 py-4">
                <h2 className="text-[13px] font-bold uppercase tracking-wider text-primary mb-1.5">{item.title}</h2>
                <p className="text-[15px] text-foreground leading-relaxed">{item.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-5">
            <Link href={visionMission.link.href} className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary hover:underline underline-offset-4">
              {visionMission.link.label}
              <ArrowRight size={15} aria-hidden />
            </Link>
          </p>
        </div>
      </section>

      {/* Who we are for: three doors into one organisation */}
      <section className="py-14 md:py-16 border-b border-border" aria-label="Who we are for">
        <div className="container mx-auto px-6 md:px-12">
          <SectionLabel>{doors.label}</SectionLabel>
          <h2 className="heading-section mb-8">{doors.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {doors.items.map((door) => (
              <article key={door.title} className="bg-card border border-border rounded-xl card-pad-sm card-hover flex flex-col">
                <h3 className="text-lg font-bold text-foreground mb-2">{door.title}</h3>
                <p className="text-[15px] text-muted-foreground mb-5">{door.body}</p>
                <p className="mt-auto">
                  <Link
                    href={door.link.href}
                    className="inline-flex items-center gap-1.5 min-h-11 text-[15px] font-semibold text-primary hover:underline underline-offset-4"
                  >
                    {door.link.label}
                    <ArrowRight size={15} aria-hidden />
                  </Link>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Track record: the founder's numbers, framed as founder experience */}
      <section className="py-16 md:py-20 border-b border-border" aria-label="The experience behind Phaarvai">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-2xl mb-10">
            <SectionLabel>{trackRecord.label}</SectionLabel>
            <h2 className="heading-section mb-4">{trackRecord.title}</h2>
            <p className="text-lead">{trackRecord.intro}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-9 mb-9 max-w-4xl">
            {trackRecord.stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-4xl md:text-[2.6rem] font-extrabold tracking-tight text-primary stat-number mb-1.5">
                  <CountUp value={stat.value} />
                </p>
                <p className="text-sm text-muted-foreground leading-snug">{stat.label}</p>
              </div>
            ))}
          </div>
          <dl className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-x-8 gap-y-6 border-y border-border py-7 mb-9 max-w-5xl">
            {proofBar.map((item) => (
              <div key={item.value}>
                <dt className="text-xl md:text-2xl font-extrabold tracking-tight text-foreground">{item.value}</dt>
                <dd className="text-[13px] text-muted-foreground leading-snug mt-1">{item.label}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap items-center gap-4">
            <span className="flex -space-x-3" aria-hidden>
              {teamContent.members.map((member) =>
                member.photo ? (
                  <img
                    key={member.id}
                    src={member.photo}
                    alt=""
                    loading="lazy"
                    className="h-11 w-11 rounded-full border-2 border-white object-cover object-[center_20%] bg-muted"
                  />
                ) : null
              )}
            </span>
            <Link href="/team" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary hover:underline underline-offset-4">
              Meet the team behind the work
              <ArrowRight size={15} aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* What we do: a compact summary; the full capability story lives on its own page */}
      <section className="py-16 md:py-20 section-alt border-b border-border" aria-label="What we do">
        <div className="container mx-auto px-6 md:px-12">
          <div className="section-header max-w-2xl">
            <SectionLabel>{capabilities.label}</SectionLabel>
            <h2 className="heading-section mb-4">{capabilities.homeTitle}</h2>
            <p className="text-lead">{capabilities.homeIntro}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-7 max-w-5xl">
            {homeCapabilities.map((item) => (
              <div key={item.title} className="border-t-2 pt-4" style={{ borderTopColor: item.accent }}>
                <h3 className="font-bold text-foreground mb-1.5">{item.title}</h3>
                <p className="text-[15px] text-muted-foreground">{item.line}</p>
              </div>
            ))}
          </div>
          <p className="mt-9">
            <Link
              href="/capabilities"
              className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary hover:underline"
            >
              Explore all six capability areas
              <ArrowRight size={15} aria-hidden />
            </Link>
          </p>
        </div>
      </section>

      {/* From the field: real photography, credited, in a mosaic */}
      <section className="py-16 md:py-20 border-b border-border" aria-label="From the field">
        <div className="container mx-auto px-6 md:px-12">
          <div className="section-header max-w-2xl">
            <SectionLabel>{gallery.label}</SectionLabel>
            <h2 className="heading-section mb-4">{gallery.title}</h2>
            <p className="text-lead">{gallery.intro}</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {gallery.items.map((item, idx) => (
              <Reveal key={item.src} delay={idx * 70} className={item.span}>
                <figure className="group relative overflow-hidden rounded-xl border border-border h-56 lg:h-64">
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
            <img
              src={leadProject.image}
              alt={leadProject.imageAlt}
              loading="lazy"
              width={1200}
              height={760}
              className="w-full aspect-[16/7] object-cover object-[center_20%] rounded-lg border border-border mb-6"
            />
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
            {liveProjects.map((project) => (
              <article
                key={project.id}
                id={project.id === "viveka" ? "viveka" : undefined}
                className="bg-card border border-border rounded-xl card-pad-sm card-hover scroll-mt-28"
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  width={1200}
                  height={760}
                  className="w-full aspect-[16/10] object-cover rounded-lg border border-border mb-4"
                />
                <MaturityBadge label={project.maturity} />
                <h3 className="text-lg font-bold text-foreground mt-3.5 mb-1.5">{project.name}</h3>
                <p className="font-medium text-foreground mb-2">{project.summary}</p>
                <p className="text-[15px] text-muted-foreground mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-x-5">
                  <Link
                    href={project.href}
                    className="inline-flex items-center gap-1.5 min-h-11 text-[15px] font-semibold text-primary hover:underline underline-offset-4"
                  >
                    {project.linkLabel}
                    <ArrowRight size={15} aria-hidden />
                  </Link>
                  {project.sandboxHref && (
                    <Link
                      href={project.sandboxHref}
                      className="inline-flex items-center gap-1.5 min-h-11 text-[15px] font-semibold text-muted-foreground hover:text-primary hover:underline underline-offset-4"
                    >
                      Demo sandbox
                      <ArrowRight size={15} aria-hidden />
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10 border-t border-border pt-7">
            <h3 className="text-base font-bold text-foreground mb-2">In the lab</h3>
            <p className="text-[15px] text-muted-foreground max-w-2xl mb-5">
              Evidence we ship, at earlier stages: tooling, prototypes and one
              concept, each labelled honestly and most with a sample-data sandbox.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3 max-w-4xl">
              {labProjects.map((project) => (
                <li key={project.id} className="flex items-baseline justify-between gap-4 border-b border-border/70 pb-3">
                  <span className="flex items-baseline gap-3 min-w-0">
                    <Link href={project.href} className="font-semibold text-foreground hover:text-primary hover:underline underline-offset-4">
                      {project.name}
                    </Link>
                    <span className="text-[13px] text-muted-foreground truncate">{project.summary}</span>
                  </span>
                  <MaturityBadge label={project.maturity} />
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-8">
            <Link href="/projects" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary hover:underline underline-offset-4">
              All products and projects, with demo sandboxes
              <ArrowRight size={15} aria-hidden />
            </Link>
          </p>
        </div>
      </section>

      {/* Why we exist: the people, at human level */}
      <section className="py-16 md:py-20 section-alt border-b border-border bg-blueprint" aria-label="Why we exist">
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
      <section className="py-16 md:py-20 border-b border-border" aria-label="How we work">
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
      <section className="py-16 md:py-20" aria-label="Programmes and recognition">
        <div className="container mx-auto px-6 md:px-12">
          <SectionLabel>Programmes and recognition</SectionLabel>
          <div className="flex flex-wrap items-stretch gap-4 mb-5">
            {partners.items.map((partner) => (
              <div
                key={partner.name}
                className="flex flex-col justify-center bg-card border border-border rounded-xl px-6 py-4 shadow-sm"
              >
                <span className="flex items-center gap-3 text-lg md:text-xl font-extrabold tracking-tight text-foreground">
                  {"logo" in partner && partner.logo && (
                    <img src={partner.logo} alt="" className="h-7 w-7 object-contain" loading="lazy" />
                  )}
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

      {/* Technology we build on: a quiet logo strip */}
      <section className="pb-16 md:pb-20" aria-label="Technology we build on">
        <div className="container mx-auto px-6 md:px-12">
          <SectionLabel>{techBand.label}</SectionLabel>
          <div className="flex flex-wrap items-center gap-x-10 gap-y-5">
            {techBand.items.map((item) => (
              <span key={item.name} className="flex items-center gap-2.5 text-foreground/70">
                {"logo" in item && item.logo && (
                  <img src={item.logo} alt="" className="h-6 w-6 object-contain" loading="lazy" />
                )}
                <span className="text-[15px] font-bold tracking-tight">{item.name}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <FlowDivider color="#1F9D66" />

      {/* Closing invitation */}
      <section className="py-16 md:py-20 section-cta border-t border-border" aria-label="Contact">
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
      <Testimonials />
    </>
  );
}
