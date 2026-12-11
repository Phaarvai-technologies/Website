import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { portfolio } from "@/content/portfolio";
import { CTASection } from "@/components/CTASection";
import { PageSEO } from "@/components/PageSEO";

const liveIds = new Set(["xfactory", "viveka"]);

function PortfolioCard({ entry }: { entry: (typeof portfolio)[number] }) {
  return (
    <article
      className={`bg-card border rounded-xl card-pad-sm ${
        entry.id === "xfactory" ? "border-2 border-primary/50" : "border-border"
      }`}
    >
      <img
        src={entry.image}
        alt={entry.imageAlt}
        loading="lazy"
        width={1200}
        height={760}
        className="w-full aspect-[16/10] object-cover rounded-lg border border-border mb-4"
      />
      <span className="inline-block text-[11px] font-mono font-medium tracking-[0.12em] uppercase text-primary bg-primary/[0.08] border border-primary/20 px-2.5 py-1 rounded-full">
        {entry.maturity}
      </span>
      <h2 className="text-lg font-bold text-foreground mt-3.5 mb-1.5">{entry.name}</h2>
      <p className="font-medium text-foreground mb-2">{entry.summary}</p>
      <p className="text-[15px] text-muted-foreground">{entry.description}</p>
      <div className="flex flex-wrap gap-x-5 gap-y-1 mt-3">
        {entry.href !== "/projects" && (
          <Link
            href={entry.href}
            className="inline-flex items-center gap-1.5 min-h-11 text-[15px] font-semibold text-primary hover:underline underline-offset-4"
          >
            {entry.linkLabel}
            <ArrowRight size={15} aria-hidden />
          </Link>
        )}
        {entry.sandboxHref && (
          <Link
            href={entry.sandboxHref}
            className="inline-flex items-center gap-1.5 min-h-11 text-[15px] font-semibold text-muted-foreground hover:text-primary hover:underline underline-offset-4"
          >
            Demo sandbox
            <ArrowRight size={15} aria-hidden />
          </Link>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const liveBuilds = portfolio.filter((entry) => liveIds.has(entry.id));
  const inTheLab = portfolio.filter((entry) => !liveIds.has(entry.id));
  return (
    <>
      <PageSEO
        title="Our Work"
        description="Phaarvai's portfolio: XFactory leads, with Viveka, XPloreit, VYUHA, AIMan Knowledge Commons and earlier prototypes at their honest stages, each with a sample-data sandbox."
        path="/projects"
      />

      <article className="page-shell bg-background">
        <div className="container mx-auto px-6 md:px-12">
          {/* The portfolio, in hierarchy order, with honest maturity labels. */}
          <section aria-label="The Phaarvai portfolio" className="mb-16">
            <span className="label-mono mb-4 block">Portfolio</span>
            <h1 className="heading-page mb-4">One lead product, a small portfolio behind it</h1>
            <p className="text-lead max-w-2xl mb-9">
              XFactory leads, with Viveka as the voice and language layer under
              it. Everything else sits in the lab at its honest stage: live
              tooling, prototype, in validation, or concept. Each one opens to
              its own page, and most have a sample-data sandbox you can try.
            </p>

            <h2 className="text-xl font-bold text-foreground mb-5">Live builds</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
              {liveBuilds.map((entry) => (
                <PortfolioCard key={entry.id} entry={entry} />
              ))}
            </div>

            <h2 className="text-xl font-bold text-foreground mb-2">In the lab</h2>
            <p className="text-[15px] text-muted-foreground max-w-2xl mb-5">
              Evidence we ship, at earlier stages. XPloreit is the capture
              tooling under XFactory; the prototypes and the VYUHA concept are
              shown with their stage labelled, never beside the lead product
              as if they were the same thing.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {inTheLab.map((entry) => (
                <PortfolioCard key={entry.id} entry={entry} />
              ))}
            </div>
          </section>
        </div>

        <CTASection
          title="Build with us"
          description="A pilot, a product conversation, or a scoped services engagement."
          buttonLabel="Contact Phaarvai"
          buttonHref="/contact"
        />
      </article>
    </>
  );
}
