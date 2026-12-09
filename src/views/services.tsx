import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/PageHeader";
import { servicesContent } from "@/content/services";

export default function Services() {
  const { header, areas, process, note, cta } = servicesContent;

  return (
    <article className="page-shell bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <PageHeader label={header.label} title={header.title} description={header.description} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-7 mb-20">
          {areas.map((area) => (
            <article key={area.id} id={area.id} className="scroll-mt-28 bg-card border border-border rounded-xl card-pad card-hover">
              <h2 className="text-xl font-bold text-foreground mb-3">{area.title}</h2>
              <p className="text-muted-foreground mb-6">{area.description}</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
                {area.items.map((item) => (
                  <li key={item} className="text-[15px] text-foreground/80 flex items-start gap-2">
                    <span className="mt-[9px] h-1.5 w-1.5 rounded-full bg-primary shrink-0" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <section aria-label="How an engagement runs" className="mb-20">
          <h2 className="heading-section mb-8">{process.title}</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 list-none">
            {process.steps.map((step) => (
              <li key={step.step} className="border-t-2 border-primary/60 pt-5">
                <span className="label-mono mb-2 block" aria-hidden>
                  {step.step}
                </span>
                <h3 className="text-base font-bold text-foreground mb-1.5">{step.title}</h3>
                <p className="text-[15px] text-muted-foreground">{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-label="Products and services" className="bg-muted border border-border rounded-xl card-pad mb-20">
          <h2 className="text-xl font-bold text-foreground mb-3">{note.title}</h2>
          <p className="text-muted-foreground max-w-3xl">{note.description}</p>
        </section>

        <section aria-label="Contact" className="text-center max-w-2xl mx-auto pb-4">
          <h2 className="heading-section mb-4">{cta.title}</h2>
          <p className="text-lead mb-9">{cta.description}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href={cta.primary.href}>
              <Button size="lg" className="h-12 px-8 font-semibold gap-2">
                {cta.primary.label}
                <ArrowRight size={16} aria-hidden />
              </Button>
            </Link>
            <Link href={cta.secondary.href}>
              <Button size="lg" variant="outline" className="h-12 px-8 font-semibold">
                {cta.secondary.label}
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </article>
  );
}
