import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { homeContent } from "@/content/home";
import { portfolio } from "@/content/portfolio";
import { credibility } from "@/content/credibility";
import FlowDivider from "@/components/fx/FlowDivider";
import { Testimonials } from "@/components/Testimonials";
import { VideoSection } from "@/components/VideoSection";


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
  const { hero, visionMission, problem, howWeWork, techBand, finalCta } = homeContent;
  const featured = ["xfactory","xenergy","viveka"].map(id=>portfolio.find(p=>p.id===id)!);
  const { partners } = credibility;

  return (
    <>
      {/* Hero: company first, three featured products once. Specifics live on product pages. */}
      <section
        className="hero-vivid relative overflow-hidden pt-[calc(var(--site-nav-height)+1rem)] pb-10 md:pb-12"
        aria-label="Phaarvai: AI for good"
      >
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1.02fr_0.98fr] gap-8 lg:gap-12 items-center">
          <div>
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
          </div>
          <div className="relative" aria-label="Product preview">
            <div className="bg-white/90 border border-border rounded-3xl p-3 shadow-lg">
              <Link href={featured[0].href} className="block">
                <img src={featured[0].image} alt={featured[0].imageAlt} width={1200} height={760} className="w-full aspect-[16/10] object-cover rounded-2xl border border-border" />
              </Link>
              <div className="grid grid-cols-2 gap-3 mt-3">
                {featured.slice(1).map(p=>(
                  <Link key={p.id} href={p.href} className="block group">
                    <img src={p.image} alt={p.imageAlt} loading="lazy" width={1200} height={760} className="w-full aspect-[16/9] object-cover rounded-xl border border-border" />
                    <span className="mt-1.5 flex items-center justify-between text-sm font-bold">{p.name}<ArrowRight size={14} aria-hidden /></span>
                  </Link>))}
              </div>
            </div>
          </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8" aria-label="Featured products">
            {featured.map(p=>(
              <article key={p.id} className="bg-white/90 border border-border rounded-2xl p-5 shadow-sm card-hover">
                <img src={p.image} alt={p.imageAlt} loading="lazy" width={1200} height={760} className="w-full aspect-[16/8] object-cover rounded-xl border border-border mb-4" />
                <MaturityBadge label={p.id==="xenergy"?"Energy":p.maturity} />
                <h2 className="text-xl font-extrabold mt-3 mb-1.5">{p.name}</h2>
                <p className="text-[15px] text-muted-foreground mb-4">{p.summary}</p>
                <Link href={p.href} className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline underline-offset-4">{p.linkLabel}<ArrowRight size={15} aria-hidden /></Link>
              </article>))}
          </div>
          <p className="mt-6">
            <Link href="/products" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary hover:underline underline-offset-4">
              Explore all products
              <ArrowRight size={15} aria-hidden />
            </Link>
          </p>
        </div>
      </section>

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

      {/* How we work: three principles, including verified-not-self-declared once */}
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

      <VideoSection />
      <Testimonials />

      {/* Recognition, support and technology: one strip, shown once */}
      <section className="py-16 md:py-20 border-b border-border" aria-label="Recognition and support">
        <div className="container mx-auto px-6 md:px-12">
          <SectionLabel>Recognition and support</SectionLabel>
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
          <div className="mt-10 border-t border-border pt-7">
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
    </>
  );
}
