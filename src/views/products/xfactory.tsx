import Link from "next/link";
import { ArrowRight, BadgeCheck, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CapabilityGraph } from "@/components/CapabilityGraph";
import FlowDivider from "@/components/fx/FlowDivider";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { xfactoryContent } from "@/content/xfactory";

function SectionLabel({ children }: { children: string }) {
  return <span className="label-mono mb-4 block">{children}</span>;
}

export default function XFactoryProduct() {
  const { hero, problem, howItWorks, verification, verificationScope, whoItIsFor, invite, pilot, faq, finalCta } =
    xfactoryContent;

  return (
    <>
      {/* Hero: the product, with the capability graph */}
      <section
        className="hero-vivid relative overflow-hidden pt-[calc(var(--site-nav-height)+2.5rem)] pb-20 md:pb-28"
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
              <p className="flex items-start gap-2 text-[15px] text-muted-foreground mb-5">
                <CheckCircle2 size={18} className="text-primary shrink-0 mt-0.5" aria-hidden />
                <span>{hero.note}</span>
              </p>
              <p className="text-[15px] text-muted-foreground">
                The app is where manufacturers build their record and buyers place
                requests. Use the big button above to open it.
              </p>
            </div>

            <figure className="w-full">
              <div className="bg-card border border-border rounded-xl p-4 sm:p-6 overflow-x-auto">
                <CapabilityGraph className="w-full min-w-[420px] h-auto" />
              </div>
              <figcaption className="text-[13px] text-muted-foreground mt-3">
                {hero.graphCaption}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Tamil hero: the proposition in the language factory teams work in */}
      <section className="border-b border-border bg-card" aria-label="XFactory in Tamil" lang="ta">
        <div className="container mx-auto px-6 md:px-12 py-12 md:py-14">
          <div className="max-w-3xl">
            <span className="label-mono mb-4 block">தமிழில் · In Tamil</span>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground mb-4 leading-snug">
              உங்கள் தொழிற்சாலையின் திறனை உலகம் அறியட்டும்
            </h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-6">
              XFactory உங்கள் இயந்திரங்கள் என்ன செய்ய முடியும் என்பதைப் பதிவு செய்து,
              நேரில் சரிபார்த்து, உங்கள் மீதமுள்ள உற்பத்தித் திறனை அது தேவைப்படும்
              வாங்குபவர்களுடன் இணைக்கிறது. நீங்கள் ஒப்புக்கொள்வதை மட்டுமே நாங்கள்
              வெளியிடுகிறோம். தமிழ்நாட்டில் தொடங்குகிறோம்: கோயம்புத்தூர் மற்றும் திருப்பூர்.
            </p>
            <p className="text-[15px] text-muted-foreground mb-6" lang="en">
              In English: XFactory records what your machines can do, verifies it in
              person, and matches your spare capacity to buyers who need it. We publish
              only what you agree to share. Starting in Tamil Nadu: Coimbatore and Tiruppur.
            </p>
            <Link href="/contact">
              <Button size="lg" className="h-12 px-8 font-semibold gap-2">
                உங்கள் தொழிற்சாலையை வரைபடத்தில் சேர்க்கவும்
                <ArrowRight size={16} aria-hidden />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <FlowDivider color="#2563EB" />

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

      {/* How it works: points beside a sample capability record */}
      <section className="section-y" aria-label="How XFactory works">
        <div className="container mx-auto px-6 md:px-12">
          <div className="section-header max-w-2xl">
            <SectionLabel>{howItWorks.label}</SectionLabel>
            <h2 className="heading-section mb-4">{howItWorks.title}</h2>
            <p className="text-lead">{howItWorks.intro}</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-10 lg:gap-16 items-start">
            <div>
              {howItWorks.points.map((point, idx) => (
                <article key={point.title} className={`py-6 ${idx > 0 ? "border-t border-border" : "pt-0"}`}>
                  <h3 className="text-lg font-bold text-foreground mb-1.5">{point.title}</h3>
                  <p className="text-muted-foreground max-w-xl">{point.description}</p>
                </article>
              ))}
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
          <div className="max-w-4xl mt-12 bg-card border border-border rounded-xl p-6 md:p-8">
            <SectionLabel>{verificationScope.label}</SectionLabel>
            <h3 className="text-xl font-bold text-foreground mb-3">{verificationScope.title}</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl">{verificationScope.intro}</p>
            <dl>
              {verificationScope.rows.map((row) => (
                <div
                  key={row.field}
                  className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 py-3 border-t border-border first:border-t-0 first:pt-0 last:pb-0"
                >
                  <dt className="font-semibold text-foreground sm:w-56 shrink-0">{row.field}</dt>
                  <dd className="text-muted-foreground">{row.status}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Who it is for: both sides of the factory gate */}
      <section className="section-y" aria-label="Who XFactory is for">
        <div className="container mx-auto px-6 md:px-12">
          <div className="section-header max-w-2xl">
            <SectionLabel>{whoItIsFor.label}</SectionLabel>
            <h2 className="heading-section mb-4">{whoItIsFor.title}</h2>
            <p className="text-lead">{whoItIsFor.intro}</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-7">
            {whoItIsFor.audiences.map((audience) => (
              <article key={audience.title} className="bg-card border border-border rounded-xl card-pad card-hover">
                <h3 className="text-xl font-bold text-foreground mb-3">{audience.title}</h3>
                <p className="text-muted-foreground mb-6">{audience.description}</p>
                <ul className="flex flex-col gap-3">
                  {audience.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <CheckCircle2 size={19} className="text-primary shrink-0 mt-0.5" aria-hidden />
                      <span className="text-[15px] font-medium text-foreground">{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Invite: join the pilot, on this page */} 
      <section className="section-y border-y border-border" aria-label="Join the XFactory pilot">
        <div className="container mx-auto px-6 md:px-12">
          <div className="section-header max-w-3xl">
            <SectionLabel>{invite.label}</SectionLabel>
            <h2 className="heading-section mb-4">{invite.title}</h2>
            <p className="text-lead">{invite.intro}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {invite.paths.map((path) => (
              <article key={path.title} className="bg-card border border-border rounded-xl p-6 md:p-8">
                <h3 className="text-xl font-bold text-foreground mb-3">{path.title}</h3>
                <p className="text-muted-foreground mb-6">{path.description}</p>
                <Link href={path.link.href}>
                  <Button size="lg" className="h-12 px-8 font-semibold gap-2">
                    {path.link.label}
                    <ArrowRight size={16} aria-hidden />
                  </Button>
                </Link>
              </article>
            ))}
          </div>
          <div className="text-center">
            <Link href={invite.appCta.href}>
              <Button size="lg" className="h-14 px-10 text-lg font-bold gap-2">
                {invite.appCta.label}
                <ArrowRight size={20} aria-hidden />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Pilot: intro and CTA beside checklist rows */}
      <section className="section-y section-alt border-y border-border" aria-label="Pilots">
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
