import Link from "next/link";
import { Instagram, Facebook, Phone, Mail, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { DragonMark } from "@/components/ui/Motifs";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-green-900 text-brand-cream-50">
      <div className="pointer-events-none absolute -right-24 -top-24 text-brand-gold/10">
        <DragonMark className="h-80 w-80" />
      </div>

      <div className="container-luxe relative grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-baseline gap-2">
            <span className="font-chinese text-3xl font-bold text-brand-gold">上海</span>
            <span className="font-devanagari text-2xl text-brand-cream-50">शांघाय</span>
          </div>
          <h3 className="mt-3 font-display text-2xl">Shanghai</h3>
          <p className="eyebrow mt-1 !text-[10px]">Chinese Cuisine · Since 2010</p>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-brand-cream-50/70">
            A Vile Parle institution for authentic Indo-Chinese, Seafood & Thai — crafted without MSG, with less oil.
          </p>
        </div>

        <div>
          <p className="eyebrow">Visit</p>
          <div className="mt-4 space-y-2 text-sm text-brand-cream-50/80">
            <p className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" /> <span>{siteConfig.address.line1},<br />{siteConfig.address.line2}, {siteConfig.address.city} – {siteConfig.address.pincode}</span></p>
            <p className="flex items-center gap-3"><Phone className="h-4 w-4 shrink-0 text-brand-gold" /> <a href={`tel:${siteConfig.phoneE164}`} className="hover:text-brand-gold">{siteConfig.phone}</a></p>
            <p className="flex items-center gap-3"><Mail className="h-4 w-4 shrink-0 text-brand-gold" /> <a href={`mailto:${siteConfig.email}`} className="hover:text-brand-gold">{siteConfig.email}</a></p>
          </div>
        </div>

        <div>
          <p className="eyebrow">Hours</p>
          <div className="mt-4 space-y-1.5 text-sm text-brand-cream-50/80">
            {siteConfig.hours.map((h) => (
              <p key={h.label} className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-brand-gold" />
                <span className="uppercase tracking-wider text-brand-gold/80 text-[11px] w-14">{h.label}</span>
                <span>{h.value}</span>
              </p>
            ))}
            <p className="pl-7 text-xs text-brand-cream-50/50">{siteConfig.hoursNote}</p>
          </div>
        </div>

        <div>
          <p className="eyebrow">Explore</p>
          <ul className="mt-4 space-y-2 text-sm text-brand-cream-50/80">
            <li><Link href="/menu" className="hover:text-brand-gold">Menu</Link></li>
            <li><Link href="/about" className="hover:text-brand-gold">Our Story</Link></li>
            <li><Link href="/gallery" className="hover:text-brand-gold">Gallery</Link></li>
            <li><Link href="/reservations" className="hover:text-brand-gold">Reservations</Link></li>
            <li><Link href="/contact" className="hover:text-brand-gold">Contact</Link></li>
          </ul>

          <div className="mt-6 flex items-center gap-3">
            <a href={siteConfig.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-gold/30 text-brand-gold transition-colors hover:bg-brand-gold/10 cursor-pointer">
              <Instagram className="h-4 w-4" />
            </a>
            <a href={siteConfig.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-gold/30 text-brand-gold transition-colors hover:bg-brand-gold/10 cursor-pointer">
              <Facebook className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="gold-line" />
      <div className="container-luxe flex flex-col items-center justify-between gap-3 py-6 text-xs text-brand-cream-50/50 md:flex-row">
        <p>© {new Date().getFullYear()} Shanghai Chinese Cuisine · All rights reserved.</p>
        <p className="flex items-center gap-2">
          <span className="font-chinese">上海 · शांघाय · SHANGHAI</span>
        </p>
      </div>
    </footer>
  );
}
