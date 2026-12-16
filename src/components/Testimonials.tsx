/**
 * Testimonials: only honest, attributed quotes with written permission.
 * INTERNAL PLACEHOLDER: no verified client quote is approved for publication
 * yet, so this section intentionally renders nothing public. Add an entry
 * only with the person's name, role, organisation and permission on record.
 */
export type Testimonial = { quote: string; name: string; role: string; organisation: string; permissionOnRecord: true };
export const testimonials: Testimonial[] = [];
export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section aria-label="Testimonials" className="py-16 md:py-20 bg-[#f2f7f7] border-y border-slate-200">
      <div className="container mx-auto px-6 md:px-12">
        <span className="label-mono mb-4 block">Testimonials</span>
        <h2 className="heading-section mb-10">What partners say</h2>
        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <figure key={t.name} className="bg-white border border-slate-200 rounded-2xl p-7 shadow-sm">
              <blockquote className="text-lg leading-relaxed text-slate-800">“{t.quote}”</blockquote>
              <figcaption className="mt-5 text-sm text-slate-600"><strong className="text-slate-900">{t.name}</strong><br />{t.role}, {t.organisation}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
