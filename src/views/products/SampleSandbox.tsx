"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import DemoGate from "@/components/demo/DemoGate";
import type { SandboxData } from "@/content/products-extra";

/**
 * Shared sample-data sandbox for VYUHA and the restored projects.
 * Tabs per module, status cards, and a working checklist with
 * progress. Sample data only; nothing is stored.
 */
function SandboxInner({ data }: { data: SandboxData }) {
  const [tabId, setTabId] = useState(data.tabs[0].id);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const tab = data.tabs.find((t) => t.id === tabId) ?? data.tabs[0];
  const doneCount = tab.checklist.filter((item) => checked[`${tab.id}:${item}`]).length;
  const progress = tab.checklist.length
    ? Math.round((doneCount / tab.checklist.length) * 100)
    : 0;

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label={`${data.name} modules`}>
        {data.tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTabId(t.id)}
            aria-pressed={t.id === tabId}
            className={`px-4 py-2.5 rounded-full border text-[15px] font-semibold transition-colors ${
              t.id === tabId
                ? "bg-primary text-primary-foreground border-primary"
                : "border-border bg-card text-foreground hover:border-primary/50"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 items-start">
        <div className="bg-card border border-border rounded-2xl p-6 md:p-8">
          <span className="inline-block text-[11px] font-mono font-medium tracking-[0.12em] uppercase text-primary bg-primary/[0.08] border border-primary/20 px-2.5 py-1 rounded-full mb-4">
            {data.stage}
          </span>
          <h2 className="text-xl md:text-2xl font-bold tracking-tight text-foreground mb-2">
            {tab.title}
          </h2>
          <p className="text-muted-foreground mb-7 max-w-2xl">{tab.description}</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-7">
            {tab.metrics.map((metric) => (
              <div key={metric.label} className="border border-border rounded-xl px-4 py-3.5 bg-background/60">
                <p className="text-lg font-extrabold tracking-tight text-primary">{metric.value}</p>
                <p className="text-[13px] text-muted-foreground leading-snug">{metric.label}</p>
              </div>
            ))}
          </div>

          <ul className="space-y-3">
            {tab.items.map((item) => (
              <li
                key={item.title}
                className="flex flex-wrap items-start justify-between gap-3 border-t border-border pt-3.5"
              >
                <span className="min-w-0">
                  <span className="block font-semibold text-foreground">{item.title}</span>
                  <span className="block text-[14px] text-muted-foreground">{item.detail}</span>
                </span>
                <span className="shrink-0 text-[12px] font-semibold text-primary bg-primary/[0.08] border border-primary/20 px-2.5 py-1 rounded-full">
                  {item.status}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6">
          <h3 className="font-bold text-foreground mb-1.5">Work the checklist</h3>
          <p className="text-[14px] text-muted-foreground mb-4">
            Sample steps for this module. Tick them off to see progress move.
          </p>
          <div
            className="h-2 rounded-full bg-muted overflow-hidden mb-2"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Checklist progress"
          >
            <div
              className="h-full bg-primary rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-[13px] font-medium text-muted-foreground mb-5">
            {doneCount} of {tab.checklist.length} done
          </p>
          <ul className="space-y-2.5">
            {tab.checklist.map((item) => {
              const key = `${tab.id}:${item}`;
              const done = Boolean(checked[key]);
              return (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => setChecked((prev) => ({ ...prev, [key]: !prev[key] }))}
                    aria-pressed={done}
                    className={`w-full text-left flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-[15px] transition-colors ${
                      done
                        ? "border-primary bg-primary/[0.06] text-foreground"
                        : "border-border text-foreground hover:border-primary/50"
                    }`}
                  >
                    <CheckCircle2
                      size={17}
                      className={`shrink-0 mt-0.5 ${done ? "text-primary" : "text-muted-foreground/50"}`}
                      aria-hidden
                    />
                    <span className={done ? "line-through decoration-primary/50" : undefined}>
                      {item}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="text-[13px] text-muted-foreground mt-5">
            Sample data only. Nothing you tick here is stored.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function SampleSandbox({ data }: { data: SandboxData }) {
  return (
    <DemoGate productName={data.name} productHref={data.productHref}>
      <SandboxInner data={data} />
    </DemoGate>
  );
}
