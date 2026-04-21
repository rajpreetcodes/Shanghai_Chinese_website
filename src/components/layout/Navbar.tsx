"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Motifs";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "Our Story" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reservations", label: "Reserve" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header className="fixed left-0 right-0 top-0 z-50">
      <div className={cn("transition-all duration-300", scrolled ? "px-3 pt-3" : "px-0 pt-0")}>
        <div
          className={cn(
            "mx-auto flex items-center justify-between transition-all duration-300",
            scrolled
              ? "max-w-7xl rounded-full border border-brand-gold/20 bg-brand-green-900/95 px-5 py-3 shadow-luxe backdrop-blur-md"
              : "max-w-full bg-brand-green-900 px-6 py-4"
          )}
        >
          <Link href="/" aria-label={siteConfig.name} className="shrink-0">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative text-xs uppercase tracking-[0.22em] font-semibold transition-colors duration-200",
                    active ? "text-brand-gold" : "text-brand-cream-50/80 hover:text-brand-gold"
                  )}
                >
                  {link.label}
                  {active && <span className="absolute -bottom-1.5 left-1/2 h-px w-5 -translate-x-1/2 bg-brand-gold" />}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a href={`tel:${siteConfig.phoneE164}`} className="btn-ghost !px-5 !py-2.5 !text-[11px]" aria-label="Call restaurant">
              <Phone className="h-3.5 w-3.5" />
              {siteConfig.phone}
            </a>
          </div>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full text-brand-cream-50 lg:hidden cursor-pointer"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="absolute left-0 right-0 top-full mt-2 mx-3 rounded-3xl border border-brand-gold/20 bg-brand-green-900/98 p-6 shadow-luxe backdrop-blur-md lg:hidden animate-fade-up">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "block rounded-xl px-4 py-3 text-sm uppercase tracking-widest font-semibold transition-colors",
                      active ? "bg-brand-gold/10 text-brand-gold" : "text-brand-cream-50/85 hover:bg-brand-green-800"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-5 gold-line" />
          <a href={`tel:${siteConfig.phoneE164}`} className="btn-primary mt-5 w-full">
            <Phone className="h-4 w-4" /> Call {siteConfig.phone}
          </a>
        </div>
      )}
    </header>
  );
}
