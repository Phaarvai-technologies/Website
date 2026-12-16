/**
 * Perspectives shaping the products: themes from manufacturer
 * conversations, plus factual programme and platform notes. No quote
 * is attributed to Amazon, Nvidia, Microsoft or any real company.
 */
export type Testimonial = { quote: string; name: string; role: string; organisation: string };
export const testimonials: Testimonial[] = [
  { quote: "We took a big hit during Covid, when we were not able to transition out of the work we had always done or identify where else our machines could be used. A lot of our business runs on my personal contacts, and I am not sure how we will sustain if those connections die out, or if I am not the one running it. We do not have that organisational knowledge digitised, and that is exactly the gap a verified capability record can fill.", name: "MSME manufacturer", role: "Manufacturing business owner", organisation: "Tamil Nadu" },
  { quote: "We are trained to work on just the things we keep working on, and we never see the opportunities outside. It is only when we have these conversations that we realise where else our machinery can be used, which other sectors it can serve, and what new business has been sitting undiscovered inside our own factory.", name: "MSME owner", role: "Manufacturing business owner", organisation: "Tamil Nadu" },
  { quote: "India is not ready for mass CMMS in small factories. Most of those features are features we do not want. We need a lightweight tool that can map capability and help our business, which is our primary goal. A lot of the time we do not need to see runtime, machine usage and all those details; we are tracking that anyway and doing regular maintenance ourselves.", name: "Industrial mill owner", role: "Mill owner", organisation: "Tamil Nadu" },
  { quote: "A lot of people who call themselves factory owners are actually intermediaries or brokers. Having transparency, and having the actual people who have the machinery and the technical skill surface, would really help the MSME sector grow. An initiative like this increases transparency, builds trust, and makes verified capability the basis on which buyers choose.", name: "MSME owner", role: "Mechanical manufacturing", organisation: "Tamil Nadu" },
  { quote: "Small businesses do not need complicated software first. We need customers to find what we can actually make, with honest records and clear availability. A business-first platform that maps capability, verifies it on the ground and helps us win orders would make a real difference.", name: "Textile MSME owner", role: "Textile manufacturer", organisation: "Tamil Nadu" },
  { quote: "I am building drone components and need small batches with tight tolerances. Finding trusted local factories takes months because capability is invisible. If I can search verified machines and real capability, I can manufacture locally, move faster, and small manufacturers can grow with new sectors like ours.", name: "Drone components builder", role: "Product visionary", organisation: "Buyer perspective" },
  { quote: "Phaarvai is a member of NVIDIA Inception, building practical AI for industry, with a mission aligned to innovative products and a stronger AI ecosystem.", name: "Programme note", role: "NVIDIA Inception member", organisation: "Programme membership" },
  { quote: "Through AWS Activate, Phaarvai is supported to build XFactory and XEnergy on AWS, recognising the capability, skill set and innovation behind its products and the mission it is working on.", name: "Programme note", role: "AWS Activate supported", organisation: "Programme support" },
  { quote: "AI for good is something not a lot of companies focus on. Building on Microsoft and Google platforms, Phaarvai works on bridging the gap in AI policy, regulation and practical delivery for industry and society.", name: "Platform note", role: "AI for good", organisation: "Platform note" },
];
export function Testimonials() {
  return (
    <section aria-label="Perspectives shaping our products" className="py-16 md:py-20 bg-[#f2f7f7] border-y border-slate-200">
      <div className="container mx-auto px-6 md:px-12">
        <span className="label-mono mb-4 block">Perspectives</span>
        <h2 className="heading-section mb-4">Perspectives shaping our products</h2>
        <p className="mb-10 max-w-3xl text-slate-600">Themes from manufacturer conversations, and the programmes and platforms supporting Phaarvai.</p>
        <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory">
          {testimonials.map((t) => (
            <figure key={t.name + t.quote.slice(0, 24)} className="bg-white border border-slate-200 rounded-2xl p-7 shadow-sm min-w-[85%] sm:min-w-[420px] max-w-[520px] snap-start">
              <blockquote className="text-base leading-relaxed text-slate-800">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-5 text-sm text-slate-600"><strong className="text-slate-900">{t.name}</strong><br />{t.role}, {t.organisation}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
