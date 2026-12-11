import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageSEO } from "@/components/PageSEO";
import { programmesContent } from "@/content/programmes";

function SectionLabel({ children }: { children: string }) {
  return <span className="label-mono mb-4 block">{children}</span>;
}

export default function Programmes() {
  const { hero, problem, whatMoneyBuys, measures, whyUs, scope, ask } = programmesContent;

  return (
    <>
      <PageSEO
        title="Verified Capacity, Tamil Nadu | Phaarvai Programmes"
        description="Phaarvai is verifying the spare capacity of small manufacturers in Tamil Nadu, starting in Coimbatore with Tiruppur alongside, so buyers can qualify a supplier on a checked record."
        path="/programmes"
      />

      {/* Hero: the named initiative */}
      <section
        className="hero-vivid relative overflow-hidden pt-[calc(var(--site-nav-height)+2.5rem)] pb-16 md:pb-20"
        aria-label="Verified Capacity, Tamil Nadu"
      >
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-3xl">
            <SectionLabel>{hero.label}</SectionLabel>
            <h1 className="heading-hero text-4xl sm:text-5xl lg:text-6xl mb-5">{hero.title}</h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-8">{hero.intro}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href={`mailto:${ask.contact.email}`} className="sm:shrink-0">
                <Button size="lg" className="hero-cta-primary h-12 w-full sm:w-auto gap-2">
                  Fund the Tamil Nadu pilot
                  <ArrowRight size={18} aria-hidden />
                </Button>
              </a>
              <Link href={ask.secondary.href} className="sm:shrink-0">
                <Button size="lg" variant="outline" className="hero-cta-secondary h-12 w-full sm:w-auto">
                  {ask.secondary.label}
                </Button>
              </Link>
            </div>
          </div>
          <figure className="max-w-3xl mt-12 border-l-4 border-primary bg-card border-y border-r border-border rounded-r-xl px-6 py-5">
            <blockquote className="text-lg font-medium text-foreground leading-relaxed">
              {hero.committeeLine}
            </blockquote>
          </figure>
        </div>
      </section>

      {/* Problem */}
      <section className="py-16 md:py-20 border-b border-border" aria-label="The problem">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-20">
            <div>
              <SectionLabel>{problem.label}</SectionLabel>
              <h2 className="heading-section">{problem.title}</h2>
            </div>
            <div>
              {problem.points.map((point, idx) => (
                <article key={point.title} className={`py-7 ${idx === 0 ? "pt-0 lg:pt-7" : "border-t border-border"}`}>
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

      {/* What funding buys */}
      <section className="py-16 md:py-20 section-alt border-b border-border" aria-label="What funding buys">
        <div className="container mx-auto px-6 md:px-12">
          <div className="section-header max-w-2xl">
            <SectionLabel>{whatMoneyBuys.label}</SectionLabel>
            <h2 className="heading-section mb-4">{whatMoneyBuys.title}</h2>
            <p className="text-lead">{whatMoneyBuys.intro}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-9 max-w-5xl">
            {whatMoneyBuys.points.map((point) => (
              <article key={point.title} className="border-t-2 border-primary/60 pt-5">
                <h3 className="text-base font-bold text-foreground mb-1.5">{point.title}</h3>
                <p className="text-[15px] text-muted-foreground">{point.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Measures */}
      <section className="py-16 md:py-20 border-b border-border" aria-label="How we will measure it">
        <div className="container mx-auto px-6 md:px-12">
          <div className="section-header max-w-2xl">
            <SectionLabel>{measures.label}</SectionLabel>
            <h2 className="heading-section mb-4">{measures.title}</h2>
            <p className="text-lead">{measures.intro}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-8 max-w-5xl">
            {measures.items.map((item) => (
              <div key={item.title} className="border-t-2 border-primary pt-4">
                <h3 className="font-bold text-foreground mb-1.5">{item.title}</h3>
                <p className="text-[15px] text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="py-16 md:py-20 section-alt border-b border-border" aria-label="Why Phaarvai">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-3xl">
            <SectionLabel>{whyUs.label}</SectionLabel>
            <h2 className="heading-section mb-4">{whyUs.title}</h2>
            <p className="text-lead">{whyUs.intro}</p>
          </div>
        </div>
      </section>

      {/* Scope */}
      <section className="py-16 md:py-20 border-b border-border" aria-label="What funding covers">
        <div className="container mx-auto px-6 md:px-12">
          <div className="section-header max-w-2xl">
            <SectionLabel>{scope.label}</SectionLabel>
            <h2 className="heading-section">{scope.title}</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl">
            <div>
              <h3 className="font-bold text-foreground mb-4">Funding covers</h3>
              <ul className="flex flex-col gap-3">
                {scope.covers.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 size={19} className="text-primary shrink-0 mt-0.5" aria-hidden />
                    <span className="text-[15px] text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-foreground mb-4">Funding does not cover</h3>
              <ul className="flex flex-col gap-3">
                {scope.doesNotCover.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 size={19} className="text-muted-foreground shrink-0 mt-0.5" aria-hidden />
                    <span className="text-[15px] text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* The ask */}
      <section className="py-16 md:py-20 section-cta border-t border-border" aria-label="Fund the Tamil Nadu pilot">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <SectionLabel>{ask.label}</SectionLabel>
            <h2 className="heading-section mb-5">{ask.title}</h2>
            <p className="text-lead mb-8 max-w-2xl mx-auto">{ask.body}</p>
            <p className="text-[15px] text-foreground mb-10">
              <span className="font-bold">{ask.contact.name}</span>, {ask.contact.role}
              <br />
              <a
                href={`mailto:${ask.contact.email}`}
                className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline underline-offset-4 mt-1"
              >
                <Mail size={15} aria-hidden />
                {ask.contact.email}
              </a>
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href={`mailto:${ask.contact.email}`}>
                <Button size="lg" className="h-12 px-8 font-semibold gap-2">
                  Fund the Tamil Nadu pilot
                  <ArrowRight size={16} aria-hidden />
                </Button>
              </a>
              <Link href={ask.secondary.href}>
                <Button size="lg" variant="outline" className="h-12 px-8 font-semibold">
                  {ask.secondary.label}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
