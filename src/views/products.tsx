import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Factory, Leaf, Mic2, Network } from "lucide-react";
import { portfolio } from "@/content/portfolio";
import { programmesContent } from "@/content/programmes";
import { PageSEO } from "@/components/PageSEO";
import { Testimonials } from "@/components/Testimonials";
import { VideoSection } from "@/components/VideoSection";

const families = [
  { id: "industry", title: "Industrial software", note: "Verified capability, capture and matching for manufacturing ecosystems.", icon: Factory, ids: ["xfactory", "xploreit"] },
  { id: "energy", title: "Energy and infrastructure", note: "Collective power planning and resilience for campuses, estates and zones.", icon: Leaf, ids: ["xenergy", "ai-energy-demand-analytics", "resilience-resource-optimizer"] },
  { id: "voice", title: "Voice, language and knowledge", note: "Plain-language access in the languages people actually work in.", icon: Mic2, ids: ["viveka", "aiman-knowledge-commons", "government-services-ai"] },
  { id: "operations", title: "Connected operations", note: "Private networks and operating pictures for demanding environments.", icon: Network, ids: ["vyuha"] },
];

function entryFor(id: string) {
  const e = portfolio.find((p) => p.id === id)!;
  if (id === "xenergy") return { ...e, maturity: "Energy" as const, summary: "Collective power planning for SEZs, campuses and industrial estates.", description: "Shared peak management, demand shifting by agreement, solar and storage coordination, outage playbooks and an evidence ledger across independent occupants.", href: "/products/xenergy", linkLabel: "Explore XEnergy" };
  return e;
}

function ProductCard({ id }: { id: string }) {
  const e = entryFor(id);
  return (
    <article className="group bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-[0_1px_2px_rgba(15,23,42,.05)] hover:shadow-[0_18px_45px_-18px_rgba(15,23,42,.28)] hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <Link href={e.href} className="block relative overflow-hidden bg-slate-100" aria-label={e.name}>
        <img src={e.image} alt={e.imageAlt} loading="lazy" width={1200} height={760} className="w-full aspect-[16/10] object-cover object-top group-hover:scale-[1.03] transition-transform duration-500" />
        <span className="absolute left-4 bottom-4 text-[11px] font-bold tracking-[.12em] uppercase bg-white/95 text-[#0b4f4a] border border-teal-100 px-3 py-1.5 rounded-full shadow-sm">{e.maturity}</span>
      </Link>
      <div className="p-6 md:p-7 flex flex-col grow">
        <h3 className="text-xl font-extrabold tracking-tight text-slate-950">{e.name}</h3>
        <p className="font-semibold text-[#0b4f4a] mt-1.5 leading-snug">{e.summary}</p>
        <p className="text-[15px] leading-relaxed text-slate-600 mt-3 grow">{e.description}</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2 mt-5 pt-5 border-t border-slate-100">
          <Link href={e.href} className="inline-flex items-center gap-1.5 text-[15px] font-bold text-primary hover:underline underline-offset-4">{e.linkLabel}<ArrowRight size={15} aria-hidden /></Link>
          {e.sandboxHref && <Link href={e.sandboxHref} className="inline-flex items-center gap-1 text-[15px] font-semibold text-slate-500 hover:text-primary">Product tour<ArrowUpRight size={14} aria-hidden /></Link>}
        </div>
      </div>
    </article>
  );
}

export default function Products() {
  const { hero, whatMoneyBuys, measures, ask } = programmesContent;
  return (
    <>
      <PageSEO title="Products | Phaarvai" description="One Phaarvai product catalogue: industrial software, energy and infrastructure, voice and language, and connected operations." path="/products" />
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#ffffff_0%,#eef7f5_52%,#fff4e8_100%)] border-b border-slate-200 pt-[calc(var(--site-nav-height)+3rem)] pb-16 md:pb-20">
        <div className="container mx-auto px-6 md:px-12">
          <span className="label-mono mb-4 block">Products</span>
          <h1 className="heading-hero max-w-4xl">Software for industry, energy and communities.</h1>
          <p className="text-lead max-w-3xl mt-6">A tech-forward catalogue organised by product family: industrial software, energy, voice and language, and connected operations. Every product is built for access, opportunity, transparency, employment and responsible policy.</p>
          <nav aria-label="Product families" className="flex flex-wrap gap-2.5 mt-9">
            {families.map((f) => <a key={f.id} href={`#${f.id}`} className="px-4 py-2.5 rounded-full bg-white border border-slate-200 text-sm font-bold text-slate-700 hover:border-teal-600 hover:text-[#0b4f4a] shadow-sm">{f.title}</a>)}
            <a href="#verified-capacity" className="px-4 py-2.5 rounded-full bg-[#0b4f4a] text-sm font-bold text-white shadow-sm">Verified Capacity pilot</a>
          </nav>
        </div>
      </section>

      {families.map((f, i) => (
        <section key={f.id} id={f.id} aria-label={f.title} className={`py-14 md:py-20 ${i % 2 ? "bg-[#f7f9f9]" : "bg-white"}`}>
          <div className="container mx-auto px-6 md:px-12">
            <div className="flex items-start gap-4 mb-9">
              <span className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0b4f4a] text-white shadow-sm"><f.icon size={22} aria-hidden /></span>
              <div><h2 className="heading-section">{f.title}</h2><p className="text-slate-600 mt-2 max-w-2xl">{f.note}</p></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">{f.ids.map((id) => <ProductCard key={id} id={id} />)}</div>
          </div>
        </section>
      ))}

      <VideoSection />
      <Testimonials />

      <section id="verified-capacity" aria-label="Verified Capacity pilot" className="py-16 md:py-24 bg-[#0b2e35] text-white">
        <div className="container mx-auto px-6 md:px-12 grid lg:grid-cols-[1.15fr_.85fr] gap-12">
          <div>
            <span className="text-[11px] font-mono font-bold tracking-[.14em] uppercase text-teal-300">XFactory pilot · India</span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mt-4">{hero.title}</h2>
            <p className="text-white/75 text-lg leading-relaxed mt-5">We’re inviting small manufacturers across India to join the XFactory pilot. {hero.intro}</p>
            <blockquote className="border-l-4 border-orange-400 bg-white/5 rounded-r-xl px-6 py-5 mt-8 text-lg font-medium leading-relaxed">{hero.committeeLine}</blockquote>
            <div className="flex flex-col sm:flex-row gap-3 mt-9">
              <a href={`mailto:${ask.contact.email}`} className="inline-flex justify-center items-center gap-2 h-12 px-7 rounded-xl bg-orange-500 hover:bg-orange-600 font-bold shadow-lg">Fund the XFactory pilot<ArrowRight size={17} aria-hidden /></a>
              <Link href="/products/xfactory" className="inline-flex justify-center items-center h-12 px-7 rounded-xl border border-white/30 hover:bg-white/10 font-bold">Explore XFactory</Link>
            </div>
          </div>
          <div className="bg-white text-slate-900 rounded-2xl p-7 md:p-8 shadow-2xl self-start">
            <h3 className="text-xl font-extrabold">{whatMoneyBuys.title}</h3>
            <ul className="mt-5 space-y-4">
              {whatMoneyBuys.points.map((p) => <li key={p.title} className="flex gap-3"><CheckCircle2 size={19} className="text-teal-700 shrink-0 mt-0.5" aria-hidden /><span className="text-[15px] text-slate-600"><strong className="text-slate-900">{p.title}.</strong> {p.description}</span></li>)}
            </ul>
            <h4 className="font-extrabold mt-8 mb-3">Pilot measures</h4>
            <ul className="space-y-2.5">{measures.items.map((m) => <li key={m.title} className="text-[15px] text-slate-600 border-t border-slate-100 pt-2.5"><strong className="text-slate-900">{m.title}:</strong> {m.description}</li>)}</ul>
          </div>
        </div>
      </section>
    </>
  );
}
