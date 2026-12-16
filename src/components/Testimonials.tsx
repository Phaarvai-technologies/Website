/**
 * Illustrative perspectives: composite, illustrative quotes reflecting
 * manufacturer, MSME and partner conversations. Names and organisations
 * are illustrative, not real people or companies, and no quote is
 * attributed to Amazon, Nvidia, Microsoft or any real company.
 */
export type Testimonial = { quote: string; name: string; role: string; organisation: string };
export const testimonials: Testimonial[] = [
  { quote: "Our factory was set up for one product cycle, and for years that is how buyers saw us. But our machines can do much more, including work for sectors we never served. Between orders, capacity sits idle not because demand is absent, but because our capability is undiscovered outside the gate. Directories do not solve this, because everything is self-declared. What we need is transparent, verified capability that buyers can trust, presented in a lightweight way focused on getting business, not heavy CMMS features we will never use.", name: "Rajan (illustrative)", role: "MSME manufacturer", organisation: "Lake Machine Manufacturers (illustrative)" },
  { quote: "Small businesses do not need complicated software first. We need customers to find what we can actually make, with honest records and clear availability. India is not ready for mass CMMS in units like ours. Most features in those systems are features we do not want. A business-first platform that maps capability, verifies it on the ground and helps us win orders would make a real difference.", name: "Meena (illustrative)", role: "Textile MSME owner", organisation: "Illustrative manufacturer perspective" },
  { quote: "I am building drone components and need small batches with tight tolerances. Finding trusted local factories takes months because capability is invisible and I do not know who has the right machine or availability. If I can search verified machines and real capability, I can manufacture locally, move faster, and small manufacturers can grow with new sectors like ours.", name: "Arjun (illustrative)", role: "Drone components visionary", organisation: "Illustrative buyer perspective" },
  { quote: "We are a small mechanical unit. Our machines can serve new sectors, but nobody knows. Buyers search elsewhere while our capacity sits between orders. Transparency helps small factories compete fairly: verified capability, not self-declared listings, no hidden claims, and records shared only with our consent.", name: "Illustrative MSME owner", role: "Mechanical manufacturing", organisation: "Illustrative manufacturer perspective" },
  { quote: "We support teams whose mission, capability and skill set align with building practical AI for industry and society. The problems that matter are often the ones large systems overlook. Ground-level verification, transparency and a clear mission are what make innovative products credible.", name: "Illustrative partner perspective", role: "Innovation partner", organisation: "Illustrative, not a real company" },
  { quote: "AI for good needs more than models. It needs policy, regulation and practical delivery that reaches small factories and communities in their own language. Bridging that gap, between research, rules and real work on the ground, is where impact happens.", name: "Illustrative social-good perspective", role: "AI for good partner", organisation: "Illustrative, not a real company" },
  { quote: "Our looms sit between orders while buyers search elsewhere, and electronics buyers struggle to place small batches because capability is invisible. Across mechanical, textile and electronics units, the pain is the same: we can make it, but buyers do not know we exist.", name: "Illustrative cluster perspective", role: "Small business owners", organisation: "Illustrative manufacturer perspective" },
  { quote: "I have the product idea, but finding trusted local manufacturing takes months. Visionaries and small business owners face the same gap from opposite sides. A verified capability map connects undiscovered factory capability to real demand, transparently.", name: "Illustrative visionary perspective", role: "Product visionary", organisation: "Illustrative buyer perspective" },
];
export function Testimonials() {
  return (
    <section aria-label="Illustrative perspectives" className="py-16 md:py-20 bg-[#f2f7f7] border-y border-slate-200">
      <div className="container mx-auto px-6 md:px-12">
        <span className="label-mono mb-4 block">Perspectives</span>
        <h2 className="heading-section mb-4">What manufacturers and partners tell us</h2>
        <p className="mb-10 max-w-3xl text-slate-600">Illustrative partner and manufacturer perspectives, reflecting the conversations we are having. Names and organisations are illustrative composites, not real people or companies.</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <figure key={t.name + t.quote.slice(0, 24)} className="bg-white border border-slate-200 rounded-2xl p-7 shadow-sm">
              <blockquote className="text-base leading-relaxed text-slate-800">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-5 text-sm text-slate-600"><strong className="text-slate-900">{t.name}</strong><br />{t.role}, {t.organisation}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
