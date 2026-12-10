"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, BadgeCheck, ScanLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import DemoGate from "@/components/demo/DemoGate";

const steps = [
  {
    title: "1 · Guided walkthrough",
    body: "The factory team member walks the floor with a phone, prompted by voice in their own language: where to stand, what to film, when to pause on a nameplate. This frame is from a sample walkthrough.",
  },
  {
    title: "2 · Machine detection",
    body: "Computer vision localises the equipment in the frame and identifies each machine type. Detections are drafts, marked as such, until a person checks them.",
  },
  {
    title: "3 · Nameplate reading",
    body: "Pausing on a nameplate lets XPloreit read the make, model and key specifications, then match them against the curated machine capability knowledge base.",
  },
  {
    title: "4 · Draft capability record",
    body: "The draft record assembles everything with its evidence and a status per field. A Phaarvai team member verifies it against the footage and with the factory before it is published in XFactory.",
  },
];

const detections = [
  { x: 24, y: 96, w: 150, h: 120, label: "CNC lathe", tone: "#D95D0B" },
  { x: 196, y: 76, w: 132, h: 140, label: "VMC", tone: "#D95D0B" },
  { x: 350, y: 110, w: 120, h: 106, label: "Surface grinder", tone: "#0E7C86" },
];

function FrameScene({ showBoxes, highlightPlate }: { showBoxes: boolean; highlightPlate: boolean }) {
  return (
    <svg
      viewBox="0 0 500 300"
      className="w-full h-auto"
      role="img"
      aria-label="Sample walkthrough frame of a factory floor with three machines."
    >
      <rect x="0" y="0" width="500" height="300" rx="12" fill="hsl(210 30% 95%)" />
      <line x1="0" y1="232" x2="500" y2="232" stroke="hsl(214 20% 84%)" strokeWidth="2" />
      {detections.map((d) => (
        <g key={d.label}>
          <rect x={d.x + 14} y={d.y + 26} width={d.w - 28} height={d.h - 26} rx="6" fill="hsl(214 30% 88%)" stroke="hsl(214 20% 78%)" />
          {showBoxes && (
            <>
              <rect x={d.x} y={d.y} width={d.w} height={d.h} rx="8" fill="none" stroke={d.tone} strokeWidth="2" />
              <rect x={d.x} y={d.y - 24} width={d.label.length * 7.4 + 16} height="20" rx="10" fill={d.tone} />
              <text x={d.x + 8} y={d.y - 10} fontSize="11" fontWeight="700" fill="white">
                {d.label}
              </text>
            </>
          )}
        </g>
      ))}
      {highlightPlate && (
        <g>
          <rect x="52" y="140" width="86" height="52" rx="6" fill="white" stroke="#D95D0B" strokeWidth="2.5" />
          <text x="62" y="160" fontSize="10" fontWeight="700" fill="hsl(214 68% 14%)">ACE Micromatic</text>
          <text x="62" y="175" fontSize="10" fill="hsl(215 16% 47%)">Jobber XL · 2021</text>
          <text x="62" y="188" fontSize="10" fill="hsl(215 16% 47%)">Chuck 200 mm</text>
        </g>
      )}
    </svg>
  );
}

const recordRows = [
  { field: "Machine", value: "CNC lathe, ACE Micromatic Jobber XL", status: "Draft" },
  { field: "Chuck size", value: "200 mm", status: "Draft" },
  { field: "Max turning diameter", value: "320 mm", status: "In check" },
  { field: "Materials", value: "Mild steel, stainless, aluminium", status: "Confirmed with factory" },
  { field: "Availability", value: "Spare capacity, confirmed this week", status: "Dated" },
];

function XPloreitDemoInner() {
  const [step, setStep] = useState(0);
  const current = steps[step];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6 items-start">
      <div className="bg-card border border-border rounded-2xl p-5 md:p-7">
        {step < 3 ? (
          <FrameScene showBoxes={step >= 1} highlightPlate={step >= 2} />
        ) : (
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <ScanLine size={19} className="text-primary" aria-hidden />
              <h3 className="font-bold text-foreground">Draft capability record · sample unit</h3>
            </div>
            <dl>
              {recordRows.map((row) => (
                <div key={row.field} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5 border-t border-border py-3.5 first:border-t-0 first:pt-0">
                  <dt className="font-semibold text-foreground sm:w-48 shrink-0">{row.field}</dt>
                  <dd className="text-muted-foreground flex-1">{row.value}</dd>
                  <dd>
                    <span className="inline-block text-[11px] font-mono font-medium tracking-[0.08em] uppercase text-primary bg-primary/[0.08] border border-primary/20 px-2 py-0.5 rounded-full">
                      {row.status}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="flex items-start gap-2 text-[15px] text-muted-foreground mt-5">
              <BadgeCheck size={17} className="text-primary shrink-0 mt-0.5" aria-hidden />
              Every field carries its status. Nothing here is published until a person has checked
              it against the footage and with the factory.
            </p>
          </div>
        )}
      </div>

      <div className="bg-card border border-border rounded-2xl p-6">
        <div className="flex gap-1.5 mb-6" aria-hidden>
          {steps.map((s, i) => (
            <span
              key={s.title}
              className={`h-1.5 flex-1 rounded-full ${i <= step ? "bg-primary" : "bg-border"}`}
            />
          ))}
        </div>
        <h2 className="text-xl font-extrabold tracking-tight text-foreground mb-3">{current.title}</h2>
        <p className="text-muted-foreground leading-relaxed mb-8">{current.body}</p>
        <div className="flex gap-3">
          <Button
            variant="outline"
            className="gap-2"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ArrowLeft size={16} aria-hidden />
            Back
          </Button>
          <Button
            className="hero-cta-primary gap-2 flex-1"
            disabled={step === steps.length - 1}
            onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}
          >
            {step === steps.length - 1 ? "End of demo" : "Next step"}
            <ArrowRight size={16} aria-hidden />
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function XPloreitDemo() {
  return (
    <DemoGate productName="XPloreit" productHref="/products/xploreit">
      <XPloreitDemoInner />
    </DemoGate>
  );
}
