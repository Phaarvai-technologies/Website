"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/capabilities", label: "What we do" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/team", label: "Team" },
];
const productLinks = [
  { href: "/products", label: "All products", note: "One catalogue, organised by product family" },
  { href: "/products/xfactory", label: "XFactory", note: "Verified factory capability and spare capacity matching" },
  { href: "/products/xenergy", label: "XEnergy", note: "Collective power planning for SEZs and campuses" },
  { href: "/products/viveka", label: "Viveka", note: "Voice-first document explainer, in your language" },
  { href: "/products/xploreit", label: "XPloreit", note: "Walkthrough capture and machine identification" },
  { href: "/products/vyuha", label: "VYUHA", note: "Tactical private 5G operations layer" },
  { href: "/products#verified-capacity", label: "Verified Capacity, Tamil Nadu", note: "Fund or join the manufacturer pilot" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-[0_1px_0_rgba(15,23,42,.03)]">
      <div className="h-1 bg-[linear-gradient(90deg,#0b4f4a,#15917b_45%,#f97316)]" />
      <div className="container mx-auto px-6 md:px-12 h-[var(--site-nav-height)] flex items-center justify-between gap-6">
        <Link href="/" className="shrink-0" aria-label="Phaarvai home"><Image src="/images/logo-transparent.png" alt="Phaarvai" width={300} height={96} priority className="h-16 w-auto object-contain" /></Link>
        <div className="hidden xl:flex items-center gap-1">
          <div className="relative group">
            <button type="button" aria-haspopup="true" className={`px-4 py-2.5 rounded-lg font-semibold inline-flex items-center gap-1.5 ${active("/products") ? "text-[#0b4f4a] bg-teal-50" : "text-slate-700 hover:bg-slate-100"}`}>Products<ChevronDown size={16} aria-hidden className="transition-transform group-hover:rotate-180" /></button>
            <div className="absolute left-0 top-full pt-2 opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:visible transition-all">
              <div className="w-96 bg-white border border-slate-200 rounded-2xl shadow-2xl p-2">
                {productLinks.map((l) => <Link key={l.href + l.label} href={l.href} className="block px-4 py-3 rounded-xl hover:bg-[#f2f7f7]"><span className="block font-bold text-slate-950">{l.label}</span><span className="block text-[13px] text-slate-500 mt-0.5">{l.note}</span></Link>)}
              </div>
            </div>
          </div>
          {links.map((l) => <Link key={l.href} href={l.href} className={`px-4 py-2.5 rounded-lg font-semibold ${active(l.href) ? "text-[#0b4f4a] bg-teal-50" : "text-slate-700 hover:bg-slate-100"}`}>{l.label}</Link>)}
        </div>
        <Link href="/contact" className="hidden xl:block"><Button className="font-bold px-6">Start a pilot</Button></Link>
        <button className="xl:hidden p-2 rounded-lg hover:bg-slate-100" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open ? <X size={22} /> : <Menu size={22} />}</button>
      </div>
      {open && <div className="xl:hidden bg-white border-t border-slate-200 px-6 py-4 max-h-[calc(100vh-var(--site-nav-height))] overflow-y-auto">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 px-3 pb-1">Products</p>
        {productLinks.map((l) => <Link key={l.href + l.label} href={l.href} className="block px-3 py-3 rounded-lg font-semibold text-slate-800 hover:bg-slate-100">{l.label}</Link>)}
        <div className="border-t border-slate-200 my-2" />
        {links.map((l) => <Link key={l.href} href={l.href} className="block px-3 py-3 rounded-lg font-semibold text-slate-800 hover:bg-slate-100">{l.label}</Link>)}
        <Link href="/contact" className="block pt-3"><Button className="w-full justify-center font-bold">Start a pilot</Button></Link>
      </div>}
    </nav>
  );
}
