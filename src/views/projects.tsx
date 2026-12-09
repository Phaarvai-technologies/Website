"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search } from "lucide-react";
import { projects } from "@/content/projects";
import { portfolio } from "@/content/portfolio";
import { ProjectCard } from "@/components/ProjectCard";
import { CTASection } from "@/components/CTASection";
import { PageSEO } from "@/components/PageSEO";
import { Input } from "@/components/ui/input";
import { projectMatchesSearch } from "@/lib/projectSearch";

export default function Projects() {
  const [search, setSearch] = useState("");

  const filtered = useMemo(
    () => projects.filter((project) => projectMatchesSearch(project, search)),
    [search]
  );

  return (
    <>
      <PageSEO
        title="Projects & Deployments"
        description="Explore Phaarvai's applied AI systems, operational platforms, and deployment environments across institutional domains."
        path="/projects"
      />

      <article className="page-shell bg-background">
        <div className="container mx-auto px-6 md:px-12">
          {/* The portfolio, in hierarchy order, with honest maturity labels.
              The searchable catalogue below is the wider project record. */}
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
                </article>
              ))}
            </div>
          </section>

          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="relative max-w-lg">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by title, technology, domain, tag, or capability..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 h-11 bg-card"
                aria-label="Search projects by title, technology, domain, or capability"
              />
            </div>
          </motion.div>

          <motion.p
            key={`count-${filtered.length}-${search}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[15px] text-muted-foreground mb-8"
          >
            Showing {filtered.length} of {projects.length} projects
          </motion.p>

          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16 border border-dashed border-border rounded-2xl"
            >
              <p className="text-muted-foreground">No projects match your filters.</p>
              <p className="text-sm text-muted-foreground/70 mt-2">
                Try a different search term or clear your search.
              </p>
            </motion.div>
          ) : (
            <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-7">
              <AnimatePresence mode="popLayout">
                {filtered.map((project, idx) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    delay={Math.min(idx * 0.03, 0.15)}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>

        <CTASection
          title="Partner on your next deployment"
          description="AI systems engineered for institutional and operational environments."
          buttonLabel="Partner With Us"
          buttonHref="/partner#contact"
        />
      </article>
    </>
  );
}
