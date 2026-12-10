import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homeContent } from "@/content/home";
import { PageSEO } from "@/components/PageSEO";
import { CTASection } from "@/components/CTASection";
import Reveal from "@/components/fx/Reveal";
import SystemDiagram from "@/components/fx/SystemDiagram";
import SpotCard from "@/components/fx/SpotCard";
import { Sparkline, TwinBox, MiniGraph, CityDots, Waveform, BarsMini } from "@/components/fx/mini";

const tileVisuals = [TwinBox, Sparkline, MiniGraph, CityDots, Waveform, BarsMini];
const tileSpans = ["lg:col-span-2", "", "", "lg:col-span-2", "", "lg:col-span-2"];

function SectionLabel({ children }: { children: string }) {
  return <span className="label-mono mb-4 block">{children}</span>;
}

export default function Capabilities() {
  const { capabilities, skills } = homeContent;

  return (
    <>
      <PageSEO
        title="What We Do"
        description="Phaarvai's capability areas: smart infrastructure and digital twins, energy intelligence, industrial AI, AI for cities, voice and language access, and data platforms."
        path="/capabilities"
      />

      <article className="page-shell bg-background">
        <div className="container mx-auto px-6 md:px-12">
          <section aria-label="What we do" className="mb-20 md:mb-24">
            <SectionLabel>{capabilities.label}</SectionLabel>
            <h1 className="heading-page mb-4">{capabilities.title}</h1>
            <p className="text-lead max-w-2xl mb-10">{capabilities.intro}</p>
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
                      <h2 className="text-lg font-bold text-foreground mb-2">{item.title}</h2>
                      <p className="text-[15px] text-muted-foreground mb-5">{item.line}</p>
                      <p className="text-[13px] text-muted-foreground border-t border-border pt-4 mt-auto">
                        {item.basis}
                      </p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </section>

          <section aria-label="How it connects" className="mb-20 md:mb-24">
            <div className="max-w-2xl mb-10">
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
          </section>

          <section aria-label="The skillset behind the work" className="mb-4">
            <div className="max-w-2xl mb-10">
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
            <p className="mt-10">
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary hover:underline"
              >
                See how we work with institutions
                <ArrowRight size={15} aria-hidden />
              </Link>
            </p>
          </section>
        </div>

        <CTASection
          title="Put this to work"
          description="A pilot, a product conversation, or a scoped services engagement."
          buttonLabel="Contact Phaarvai"
          buttonHref="/contact"
        />
      </article>
    </>
  );
}
