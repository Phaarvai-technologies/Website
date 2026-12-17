"use client";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { siteContent } from "@/content/site";
const productLinks = [
  { label: "All products", href: "/products" },
  { label: "XFactory", href: "/products/xfactory" },
  { label: "XEnergy", href: "/products/xenergy" },
  { label: "Viveka", href: "/products/viveka" },
  { label: "XPloreit", href: "/products/xploreit" },
  { label: "VYUHA", href: "/products/vyuha" },
  { label: "XFactory pilot", href: "/products#verified-capacity" },
];
const companyLinks = [
  { label: "What we do", href: "/capabilities" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Team", href: "/team" },
  { label: "Partner with us", href: "/partner" },
  { label: "Start a pilot", href: "/contact?intent=manufacturer" },
];
export function Footer() {
  const { footer } = siteContent;
  return <footer className="bg-[#0b2e35] text-white pt-20 pb-12">
    <div className="container mx-auto px-6 md:px-12">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-14 mb-16">
        <div className="lg:col-span-2">
          <img src="/images/logo-transparent.png" alt="Phaarvai" className="h-14 w-auto object-contain mb-6 brightness-0 invert opacity-95" />
          <p className="text-xl font-semibold mb-3">{footer.tagline}</p>
          <p className="text-white/65 text-[15px] leading-relaxed max-w-md mb-6">{footer.statement}</p>
          <a href={`mailto:${footer.email}`} className="inline-flex items-center gap-2 text-white/75 hover:text-white"><Mail size={14} />{footer.email}</a>
        </div>
        {[["Products", productLinks], ["Company", companyLinks]].map(([title, links]) => (
          <div key={title as string}><h4 className="font-bold mb-6 text-sm uppercase tracking-wider">{title as string}</h4>
            <ul className="flex flex-col gap-3.5">{(links as typeof productLinks).map((l) => <li key={l.href + l.label}><Link href={l.href} className="text-white/65 hover:text-white inline-flex items-center group text-[15px]">{l.label}<ArrowUpRight size={13} className="ml-1 opacity-0 group-hover:opacity-100" /></Link></li>)}</ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between gap-4 text-[15px] text-white/50">
        <div><p>{footer.copyright}</p><p className="text-[13px] text-white/40 mt-1.5">{footer.legal}</p></div>
        <Link href="/contact" className="hover:text-white font-semibold">Start a pilot</Link>
      </div>
    </div>
  </footer>;
}
