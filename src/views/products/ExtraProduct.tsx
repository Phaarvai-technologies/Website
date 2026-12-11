import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductPage from "@/views/products/ProductPage";
import type { ExtraProduct } from "@/content/products-extra";

/** Hero visual for VYUHA and the restored projects: the module list, stage first. */
function ModuleVisual({ product }: { product: ExtraProduct }) {
  return (
    <figure className="w-full">
      <img
        src={`/images/products/${product.slug}.svg`}
        alt={`Sample ${product.sandbox.name} screen on sample data`}
        width={1200}
        height={760}
        className="w-full aspect-[16/10] object-cover rounded-2xl border border-border shadow-sm mb-5"
      />
      <div className="bg-white/85 border border-border rounded-2xl p-5 sm:p-7 shadow-sm">
        <div className="flex items-center justify-between gap-4 mb-5">
          <span className="text-[11px] font-mono font-medium tracking-[0.12em] uppercase text-primary bg-primary/[0.08] border border-primary/20 px-2.5 py-1 rounded-full">
            {product.stage} · sample sandbox
          </span>
          <span
            className="w-3 h-3 rounded-full shrink-0"
            style={{ backgroundColor: product.accent }}
            aria-hidden
          />
        </div>
        <ul className="space-y-2.5">
          {product.modules.map((module, idx) => (
            <li
              key={module}
              className="flex items-center gap-3.5 border border-border rounded-xl px-4 py-3 bg-background/60"
            >
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white text-sm font-bold"
                style={{ backgroundColor: product.accent }}
                aria-hidden
              >
                {idx + 1}
              </span>
              <span className="font-semibold text-foreground">{module}</span>
            </li>
          ))}
        </ul>
        <Link
          href={`/projects/${product.slug}`}
          className="inline-flex items-center gap-1.5 mt-5 text-[15px] font-semibold text-primary hover:underline underline-offset-4"
        >
          Open the sandbox
          <ArrowRight size={15} aria-hidden />
        </Link>
      </div>
      <figcaption className="text-[13px] text-muted-foreground mt-3 max-w-2xl">
        Sample screen. The sandbox shows each module working on sample data.
      </figcaption>
    </figure>
  );
}

export default function ExtraProductPage({ product }: { product: ExtraProduct }) {
  return (
    <ProductPage
      content={product.content}
      heroVisual={<ModuleVisual product={product} />}
      ariaName={product.sandbox.name}
    />
  );
}
