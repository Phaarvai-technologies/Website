import ProductPage from "@/views/products/ProductPage";
import { vivekaContent } from "@/content/viveka";

/** Hero visual: a sample explanation card with a voice waveform. */
function VivekaVisual() {
  const bars = [10, 18, 26, 34, 22, 40, 30, 46, 28, 38, 20, 32, 44, 24, 36, 16, 28, 42, 26, 34, 18, 30, 22, 14];
  return (
    <figure className="w-full">
      <div className="bg-white/85 border border-border rounded-2xl p-5 sm:p-7 shadow-sm">
        <div className="flex items-center justify-between gap-4 mb-5">
          <span className="text-[11px] font-mono font-medium tracking-[0.12em] uppercase text-primary bg-primary/[0.08] border border-primary/20 px-2.5 py-1 rounded-full">
            Electricity bill · explained
          </span>
          <span className="text-[13px] font-semibold text-muted-foreground">EN · தமிழ் · हिन्दी</span>
        </div>
        <div className="flex items-end gap-1.5 h-12 mb-5" aria-hidden>
          {bars.map((h, i) => (
            <span
              key={i}
              className="w-1.5 rounded-full bg-primary/70"
              style={{ height: `${h}px` }}
            />
          ))}
        </div>
        <p className="text-foreground font-medium leading-relaxed mb-4">
          "This is your electricity bill for May. The amount due is ₹1,240, and it must be paid by
          28 June to avoid a late fee. Your usage rose this month, mostly in the evening hours."
        </p>
        <ul className="space-y-2 text-[15px]">
          <li className="flex justify-between gap-4 border-t border-border pt-2.5">
            <span className="text-muted-foreground">Amount due</span>
            <span className="font-bold text-foreground">₹1,240</span>
          </li>
          <li className="flex justify-between gap-4 border-t border-border pt-2.5">
            <span className="text-muted-foreground">Pay by</span>
            <span className="font-bold text-foreground">28 June</span>
          </li>
          <li className="flex justify-between gap-4 border-t border-border pt-2.5">
            <span className="text-muted-foreground">Next step</span>
            <span className="font-bold text-foreground">Pay at the counter or by UPI</span>
          </li>
        </ul>
      </div>
      <figcaption className="text-[13px] text-muted-foreground mt-3 max-w-2xl">
        A sample explanation. Viveka speaks the summary, then leaves the amounts, dates and next
        step on screen.
      </figcaption>
    </figure>
  );
}

export default function VivekaProduct() {
  return <ProductPage content={vivekaContent} heroVisual={<VivekaVisual />} ariaName="Viveka" />;
}
