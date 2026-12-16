"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "/capabilities", label: "What we do" },
  { href: "/projects", label: "Projects" },
  { href: "/programmes", label: "Programmes" },
  { href: "/about", label: "About" },
  { href: "/team", label: "Team" },
];

const productLinks = [
  { href: "/products/xfactory", label: "XFactory", note: "Verified factory capability and spare capacity matching" },
  { href: "/products/xenergy", label: "XEnergy", note: "Collective power planning for SEZs and campuses, live dashboard" },
  { href: "/products/viveka", label: "Viveka", note: "Voice-first document explainer, in your language" },
  { href: "/products/xploreit", label: "XPloreit", note: "Walkthrough capture and machine identification" },
  { href: "/products/vyuha", label: "VYUHA", note: "Tactical private 5G operations layer, concept stage" },
  { href: "/products/aiman-knowledge-commons", label: "AIMan Knowledge Commons", note: "Shared knowledge, answered with its sources" },
  { href: "/projects", label: "All products and projects", note: "Every product and earlier project, with demo sandboxes" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-white/95 backdrop-blur-sm border-b border-border"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 h-[var(--site-nav-height)] flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center group shrink-0 pr-2 md:pr-4 -ml-1">
          <Image
            src="/images/logo-transparent.png"
            alt="Phaarvai"
            width={300}
            height={96}
            className={`w-auto object-contain transition-all duration-300 group-hover:scale-[1.02] ${
              isScrolled
                ? "h-[calc(var(--site-nav-height)-0.375rem)] max-h-[4.875rem]"
                : "h-[calc(var(--site-nav-height)-0.0625rem)] max-h-[5.1875rem]"
            }`}
            priority
          />
        </Link>

        <div className="hidden xl:flex items-center gap-0.5">
          <div className="relative group">
            <button
              type="button"
              aria-haspopup="true"
              className={`relative px-4 py-2.5 text-[15px] md:text-base font-medium rounded-lg transition-colors inline-flex items-center gap-1.5 ${
                pathname.startsWith("/products")
                  ? "text-primary bg-primary/8"
                  : "text-foreground/70 hover:text-foreground hover:bg-muted"
              }`}
            >
              Products
              <ChevronDown size={16} aria-hidden className="transition-transform group-hover:rotate-180" />
            </button>
            <div className="absolute left-0 top-full pt-2 opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 transition-all duration-150">
              <div className="w-80 bg-white border border-border rounded-xl shadow-lg p-2">
                {productLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block px-3.5 py-3 rounded-lg hover:bg-muted transition-colors"
                  >
                    <span className="block font-semibold text-[15px] text-foreground">{link.label}</span>
                    <span className="block text-[13px] text-muted-foreground mt-0.5 leading-snug">{link.note}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative px-4 py-2.5 text-[15px] md:text-base font-medium rounded-lg transition-colors ${
                isActive(link.href)
                  ? "text-primary bg-primary/8"
                  : "text-foreground/70 hover:text-foreground hover:bg-muted"
              }`}
            >
              {link.label}
              {isActive(link.href) && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-primary"
                />
              )}
            </Link>
          ))}
        </div>

        <div className="hidden xl:block">
          <Link href="/contact">
            <Button variant="default" className="font-semibold px-6 text-base hover-elevate">
              Start a pilot
            </Button>
          </Link>
        </div>

        <button
          className="xl:hidden p-2 rounded-lg text-foreground hover:bg-muted transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="xl:hidden bg-white border-b border-border overflow-hidden"
          >
            <div className="flex flex-col py-4 px-6 gap-1">
              <p className="px-3 pt-2 pb-1 text-[13px] font-bold uppercase tracking-wider text-muted-foreground">
                Products
              </p>
              {productLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-3 rounded-lg text-lg font-medium text-foreground/80 hover:bg-muted transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <div className="my-2 border-t border-border" />
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-3 rounded-lg text-lg font-medium transition-colors ${
                    isActive(link.href)
                      ? "text-primary bg-primary/8"
                      : "text-foreground/80 hover:bg-muted"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 mt-2 border-t border-border">
                <Link href="/contact">
                  <Button variant="default" className="w-full justify-center">
                    Start a pilot
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
