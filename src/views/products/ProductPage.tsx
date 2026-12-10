import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import FlowDivider from "@/components/fx/FlowDivider";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export interface ProductContent {
  hero: {
    label: string;
    headline: string;
    subheadline: string;
    ctaPrimary: { label: string; href: string };
    ctaSecondary: { label: string; href: string };
    note: string;
  };
  problem: {
    label: string;
    title: string;
    intro: string;
    points: { title: string; description: string }[];
  };
  howItWorks: {
    label: string;
    title: string;
    intro: string;
    points: { title: string; description: string }[];
  };
  demo: {
    label: string;
    title: string;
    intro: string;
    cta: { label: string; href: string };
  };
  whoItIsFor: {
    label: string;
    title: string;
    intro: string;
    audiences: { title: string; description: string }[];
  };
  faq: {
    label: string;
    title: string;
    items: { question: string; answer: string }[];
  };
  finalCta: {
    title: string;
    description: string;
    primary: { label: string; href: string };
    secondary: { label: string; href: string };
  };
}

function SectionLabel({ children }: { children: string }) {
  return <span className="label-mono mb-4 block">{children}</span>;
}

export default function ProductPage({
  content,
  heroVisual,
  ariaName,
}: {
  content: ProductContent;
  heroVisual: ReactNode;
  ariaName: string;
}) {
  const { hero, problem, howItWorks, demo, whoItIsFor, faq, finalCta } = content;

  return (
    <>
      <section
        className="hero-vivid relative overflow-hidden pt-[calc(var(--site-nav-height)+2.5rem)] pb-20 md:pb-28"
        aria-label={ariaName}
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
              <p className="flex items-center gap-2 text-[15px] font-medium text-foreground">
                <CheckCircle2 size={17} className="text-primary shrink-0" aria-hidden />
                {hero.note}
              </p>
            </div>
            <div className="min-w-0">{heroVisual}</div>
          </div>
        </div>
      </section>

      <FlowDivider color="#D95D0B" />

      <section className="section-y border-b border-border" aria-label={problem.title}>
        <div className="container mx-auto px-6 md:px-12">
          <div className="section-header max-w-2xl">
            <SectionLabel>{problem.label}</SectionLabel>
            <h2 className="heading-section mb-4">{problem.title}</h2>
            <p className="text-lead">{problem.intro}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {problem.points.map((point) => (
              <article key={point.title} className="bg-card border border-border rounded-xl card-pad-sm">
                <h3 className="text-lg font-bold text-foreground mb-2">{point.title}</h3>
                <p className="text-[15px] text-muted-foreground">{point.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y section-alt border-b border-border" aria-label={howItWorks.title}>
        <div className="container mx-auto px-6 md:px-12">
          <div className="section-header max-w-2xl">
            <SectionLabel>{howItWorks.label}</SectionLabel>
            <h2 className="heading-section mb-4">{howItWorks.title}</h2>
            <p className="text-lead">{howItWorks.intro}</p>
          </div>
          <ol className="list-none max-w-4xl">
            {howItWorks.points.map((point, idx) => (
              <li
                key={point.title}
                className={`relative pl-16 sm:pl-20 py-7 ${idx > 0 ? "border-t border-border" : "pt-0"}`}
              >
                <span
                  className="absolute left-0 top-7 flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground text-base font-bold stat-number"
                  aria-hidden
                >
                  {idx + 1}
                </span>
                <h3 className="text-lg font-bold text-foreground mb-1.5">{point.title}</h3>
                <p className="text-muted-foreground max-w-2xl">{point.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-y border-b border-border" aria-label={demo.title}>
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-3xl bg-card border-2 border-primary/50 rounded-xl card-pad">
            <SectionLabel>{demo.label}</SectionLabel>
            <h2 className="heading-section mb-4">{demo.title}</h2>
            <p className="text-lead mb-8">{demo.intro}</p>
            <Link href={demo.cta.href}>
              <Button size="lg" className="h-12 px-8 font-semibold gap-2">
                {demo.cta.label}
                <ArrowRight size={18} aria-hidden />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="section-y border-b border-border" aria-label={whoItIsFor.title}>
        <div className="container mx-auto px-6 md:px-12">
          <div className="section-header max-w-2xl">
            <SectionLabel>{whoItIsFor.label}</SectionLabel>
            <h2 className="heading-section mb-4">{whoItIsFor.title}</h2>
            <p className="text-lead">{whoItIsFor.intro}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {whoItIsFor.audiences.map((audience) => (
              <article key={audience.title} className="bg-card border border-border rounded-xl card-pad-sm">
                <h3 className="text-lg font-bold text-foreground mb-2">{audience.title}</h3>
                <p className="text-[15px] text-muted-foreground">{audience.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y section-alt border-b border-border" aria-label={faq.title}>
        <div className="container mx-auto px-6 md:px-12">
          <div className="section-header max-w-2xl">
            <SectionLabel>{faq.label}</SectionLabel>
            <h2 className="heading-section mb-4">{faq.title}</h2>
          </div>
          <div className="max-w-3xl">
            <FaqAccordion items={faq.items} />
          </div>
        </div>
      </section>

      <section className="section-y section-cta" aria-label="Contact">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-2xl">
            <h2 className="heading-section mb-4">{finalCta.title}</h2>
            <p className="text-lead mb-8">{finalCta.description}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href={finalCta.primary.href} className="sm:shrink-0">
                <Button size="lg" className="hero-cta-primary w-full sm:w-auto gap-2">
                  {finalCta.primary.label}
                  <ArrowRight size={18} aria-hidden />
                </Button>
              </Link>
              <Link href={finalCta.secondary.href} className="sm:shrink-0">
                <Button size="lg" variant="outline" className="hero-cta-secondary w-full sm:w-auto">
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
