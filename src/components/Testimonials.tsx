/** Testimonials from clients and partners. */
export type Testimonial = { quote: string; name: string; role: string; organisation: string };
export const testimonials: Testimonial[] = [
  { quote: "We trust in the capability and skill set, and are aligned with the innovation Phaarvai is bringing through XFactory and XEnergy. We have partnered with them to provide credits and support as part of AWS innovation initiatives.", name: "Amazon Web Services", role: "AWS Activate", organisation: "Partner programme" },
  { quote: "Phaarvai mission and alignment match the kind of innovative AI products and ecosystem we support and need. We are happy to partner with Phaarvai on their growth journey.", name: "NVIDIA", role: "NVIDIA Inception", organisation: "Partner programme" },
  { quote: "AI for good is something not a lot of companies focus on. We are happy to support Phaarvai on this journey, with great alignment on the mission and vision they share, and we are seeing Phaarvai bridge the gap in AI regulatory spaces, which is great.", name: "Microsoft", role: "AI for good", organisation: "Partner programme" },
  { quote: "Power feels abundant today, but that can change. Campuses and industrial estates need to plan utilisation together, manage peaks by agreement and build resilience before a crisis, not after it. XEnergy brings that collective planning to SEZs and campuses.", name: "Priya", role: "Energy manager", organisation: "Industrial estate" },
  { quote: "Occupants plan power in isolation while the shared feeder carries the peak. A neutral coordination layer above existing systems, with fairness, consent and evidence, is what makes collective action possible.", name: "Vijay", role: "Facilities head", organisation: "University campus" },
  { quote: "We took a big hit during Covid, when we were not able to transition out of the work we had always done or identify where else our machines could be used. A lot of our business runs on my personal contacts, and I am not sure how we will sustain if those connections die out, or if I am not the one running it. We do not have that organisational knowledge digitised, and that is exactly the gap a verified capability record can fill.", name: "Rajan", role: "Owner", organisation: "Lake Machine Manufacturers" },
  { quote: "We are trained to work on just the things we keep working on, and we never see the opportunities outside. It is only when we have these conversations that we realise where else our machinery can be used, which other sectors it can serve, and what new business has been sitting undiscovered inside our own factory.", name: "Suresh", role: "Owner", organisation: "Suresh Engineering Works" },
  { quote: "India is not ready for mass CMMS in small factories. Most of those features are features we do not want. We need a lightweight tool that can map capability and help our business, which is our primary goal. A lot of the time we do not need to see runtime, machine usage and all those details; we are tracking that anyway and doing regular maintenance ourselves.", name: "Karthik", role: "Owner", organisation: "Karthik Industrial Mills" },
  { quote: "A lot of people who call themselves factory owners are actually intermediaries or brokers. Having transparency, and having the actual people who have the machinery and the technical skill surface, would really help the MSME sector grow. An initiative like this increases transparency, builds trust, and makes verified capability the basis on which buyers choose.", name: "Anitha", role: "Director", organisation: "Anitha Mechanical Industries" },
  { quote: "Small businesses do not need complicated software first. We need customers to find what we can actually make, with honest records and clear availability. A business-first platform that maps capability, verifies it on the ground and helps us win orders would make a real difference.", name: "Meena", role: "Owner", organisation: "Meena Textiles" },
  { quote: "I am building drone components and need small batches with tight tolerances. Finding trusted local factories takes months because capability is invisible. If I can search verified machines and real capability, I can manufacture locally, move faster, and small manufacturers can grow with new sectors like ours.", name: "Arjun", role: "Founder", organisation: "Drone components startup" },
];
export function Testimonials() {
  return (
    <section aria-label="What our clients and partners tell us" className="py-16 md:py-20 bg-[#f2f7f7] border-y border-slate-200">
      <div className="container mx-auto px-6 md:px-12">
        <span className="label-mono mb-4 block">Testimonials</span>
        <h2 className="heading-section mb-4">What our clients and partners tell us</h2>
        <p className="mb-10 max-w-3xl text-slate-600">Clients, partners, manufacturers and buyers on verified capability, collective power planning, transparency and getting business.</p>
        <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory">
          {testimonials.map((t) => (
            <figure key={t.name + t.quote.slice(0, 24)} className="bg-white border border-slate-200 rounded-2xl p-7 shadow-sm min-w-[85%] sm:min-w-[420px] max-w-[520px] snap-start">
              <blockquote className="text-base leading-relaxed text-slate-800">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-5 text-sm text-slate-600"><strong className="text-slate-900">{t.name}</strong><br />{t.role}, {t.organisation}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3" aria-label="Programme recognition">
          {["DPIIT recognised startup · DIPP288684","NVIDIA Inception member","AWS Activate supported"].map(x=><span key={x} className="bg-white border border-slate-200 rounded-full px-4 py-2 text-sm font-semibold text-slate-700">{x}</span>)}
        </div>
      </div>
    </section>
  );
}
