import { Play } from "lucide-react";

const videos = [
  { id: "7-AMmrxNmbc", product: "XFactory", lang: "English · 1:34", title: "Undiscovered Capability: Verified Factory Capacity", desc: "How verified capability maps help buyers find what small factories can really make." },
  { id: "tMq6XgOhxIY", product: "XFactory", lang: "Tamil · 1:34", title: "கண்டறியப்படாத திறன்: சரிபார்க்கப்பட்ட தொழிற்சாலை திறன்", desc: "XFactory explained in Tamil for manufacturers and buyers." },
  { id: "h_nkfOXrSmk", product: "XEnergy", lang: "English · 1:39", title: "Collective Power Planning for SEZs and Campuses", desc: "Planning power together across occupants for resilience and efficiency." },
  { id: "t69brGzDEbg", product: "XEnergy", lang: "Walkthrough · 4:21", title: "XEnergy Walkthrough: Collective Power Planning", desc: "A guided walkthrough of the XEnergy dashboard and planning workflow." },
];

export function VideoSection() {
  return (
    <section className="py-16 md:py-20 border-t border-border" aria-label="Watch Phaarvai on YouTube">
      <div className="container mx-auto px-6 md:px-12">
        <span className="label-mono mb-4 block">Watch</span>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <h2 className="heading-section mb-3">See our products in action</h2>
            <p className="text-muted-foreground leading-relaxed">Short films on XFactory and XEnergy, with captions, on our YouTube channel.</p>
          </div>
          <a href="https://www.youtube.com/@Phaarvai" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 min-h-11 font-semibold text-primary hover:underline underline-offset-4">Visit YouTube channel</a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {videos.map((v) => (
            <a key={v.id} href={`https://youtu.be/${v.id}`} target="_blank" rel="noreferrer" className="group bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" aria-label={`Watch on YouTube: ${v.title}`}>
              <span className="relative block aspect-video overflow-hidden bg-slate-900">
                <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" loading="lazy" width={480} height={360} className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-300" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" aria-hidden />
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 grid place-items-center h-14 w-14 rounded-full bg-red-600 text-white shadow-xl group-hover:scale-105 transition-transform" aria-hidden><Play size={24} fill="currentColor" className="ml-0.5" /></span>
                <span className="absolute bottom-3 right-3 rounded-md bg-black/75 px-2 py-1 text-[11px] font-semibold text-white">{v.lang}</span>
              </span>
              <span className="block p-5">
                <span className="text-[11px] font-mono font-bold tracking-[0.14em] uppercase text-primary">{v.product}</span>
                <span className="block text-[17px] font-bold leading-snug text-foreground mt-2">{v.title}</span>
                <span className="block text-[14px] leading-relaxed text-muted-foreground mt-2">{v.desc}</span>
                <span className="block text-[14px] font-semibold text-primary mt-4">Watch on YouTube</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
