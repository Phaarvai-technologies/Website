"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, FlaskConical, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Demo sandbox shell: a sign-in screen with a prefilled demo account so
 * visitors can see the product experience. Sample data only; nothing is
 * stored and no real account is created.
 */
export default function DemoGate({
  productName,
  productHref,
  children,
}: {
  productName: string;
  productHref: string;
  children: ReactNode;
}) {
  const [entered, setEntered] = useState(false);

  return (
    <section
      className="hero-vivid relative overflow-hidden pt-[calc(var(--site-nav-height)+2.5rem)] pb-20 md:pb-28 min-h-[80vh]"
      aria-label={`${productName} demo sandbox`}
    >
      <div className="container mx-auto px-6 md:px-12">
        <Link
          href={productHref}
          className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary hover:underline mb-8"
        >
          <ArrowLeft size={15} aria-hidden />
          Back to {productName}
        </Link>

        {!entered ? (
          <div className="max-w-md mx-auto bg-card border border-border rounded-2xl shadow-sm p-7 md:p-9">
            <span className="inline-flex items-center gap-2 text-[11px] font-mono font-medium tracking-[0.12em] uppercase text-primary bg-primary/[0.08] border border-primary/20 px-2.5 py-1 rounded-full mb-5">
              <FlaskConical size={13} aria-hidden />
              Demo sandbox · sample data
            </span>
            <h1 className="text-2xl font-extrabold tracking-tight text-foreground mb-2">
              Sign in to the {productName} demo
            </h1>
            <p className="text-muted-foreground text-[15px] mb-7">
              This sandbox runs on sample data so you can see how {productName} works. The demo
              account is filled in for you; nothing you do here is stored.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setEntered(true);
              }}
              className="space-y-4"
            >
              <div>
                <label htmlFor="demo-email" className="block text-sm font-semibold text-foreground mb-1.5">
                  Email
                </label>
                <input
                  id="demo-email"
                  type="email"
                  defaultValue="demo@phaarvai.com"
                  className="w-full h-11 rounded-lg border border-border bg-background px-3.5 text-[15px] text-foreground"
                />
              </div>
              <div>
                <label htmlFor="demo-password" className="block text-sm font-semibold text-foreground mb-1.5">
                  Password
                </label>
                <input
                  id="demo-password"
                  type="password"
                  defaultValue="demo-demo"
                  className="w-full h-11 rounded-lg border border-border bg-background px-3.5 text-[15px] text-foreground"
                />
              </div>
              <Button type="submit" size="lg" className="hero-cta-primary w-full">
                Enter demo
              </Button>
            </form>
          </div>
        ) : (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
              <span className="inline-flex items-center gap-2 text-[11px] font-mono font-medium tracking-[0.12em] uppercase text-primary bg-primary/[0.08] border border-primary/20 px-2.5 py-1 rounded-full">
                <FlaskConical size={13} aria-hidden />
                {productName} demo · signed in as demo@phaarvai.com · sample data
              </span>
              <button
                type="button"
                onClick={() => setEntered(false)}
                className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-muted-foreground hover:text-foreground"
              >
                <LogOut size={15} aria-hidden />
                Sign out
              </button>
            </div>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
