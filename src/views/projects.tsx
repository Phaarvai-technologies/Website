import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { portfolio } from "@/content/portfolio";
import { CTASection } from "@/components/CTASection";
import { PageSEO } from "@/components/PageSEO";

export default function Projects() {
  return (
    <>
      <PageSEO
        title="Our Work"
        description="Phaarvai's portfolio: XFactory leads, with Viveka, XPloreit, XEnergy and VYUHA at their honest stages."
        path="/projects"
      />

      <article className="page-shell bg-background">
        <div className="container mx-auto px-6 md:px-12">
          {/* The portfolio, in hierarchy order, with honest maturity labels. */}
          <section aria-label="The Phaarvai portfolio" className="mb-16">
            <span className="label-mono mb-4 block">Portfolio</span>
            <h1 className="heading-page mb-4">One lead product, a small portfolio behind it</h1>
            <p className="text-lead max-w-2xl mb-9">
              XFactory leads. The supporting projects carry their honest stage:
              live build, in validation, or concept.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {portfolio.map((entry) => (
                <article
                  key={entry.id}
                  className={`bg-card border rounded-xl card-pad-sm ${
                    entry.id === "xfactory" ? "border-2 border-primary/50" : "border-border"
                  }`}
                >
                  <span className="inline-block text-[11px] font-mono font-medium tracking-[0.12em] uppercase text-primary bg-primary/[0.08] border border-primary/20 px-2.5 py-1 rounded-full">
                    {entry.maturity}
                  </span>
                  <h2 className="text-lg font-bold text-foreground mt-3.5 mb-1.5">{entry.name}</h2>
                  <p className="font-medium text-foreground mb-2">{entry.summary}</p>
                  <p className="text-[15px] text-muted-foreground">{entry.description}</p>
                  {entry.id === "xfactory" && (
                    <Link
                      href="/products/xfactory"
                      className="inline-flex items-center gap-1.5 mt-4 text-[15px] font-semibold text-primary hover:underline"
                    >
                      Explore XFactory
                      <ArrowRight size={15} aria-hidden />
                    </Link>
                  )}
                </article>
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
