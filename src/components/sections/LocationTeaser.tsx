import Link from "next/link";
import { MapPin, Clock, Phone, ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site-config";

export function LocationTeaser() {
  return (
    <section className="relative bg-brand-ink py-24 text-brand-cream-50 md:py-32">
      <div className="container-luxe grid gap-12 lg:grid-cols-5 lg:items-center">
        <div className="lg:col-span-2">
          <p className="eyebrow">Visit Us</p>
          <h2 className="mt-4 font-display text-5xl leading-[1.05] md:text-6xl">
            A familiar corner of <em className="gold-text">Vile Parle.</em>
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-brand-cream-50/70">
            Tucked on Ram Mandir Road since 2010 — easy parking in the evening, five minutes from the station.
          </p>

          <ul className="mt-8 space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-gold" />
              <span className="text-brand-cream-50/85">
                {siteConfig.address.line1},<br />
                {siteConfig.address.line2}<br />
                {siteConfig.address.city} – {siteConfig.address.pincode}
              </span>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-gold" />
              <span className="text-brand-cream-50/85">
                {siteConfig.hours.map((h) => (
                  <span key={h.label} className="block">
                    <span className="uppercase tracking-widest text-[10px] text-brand-gold/80 mr-2">{h.label}</span>
                    {h.value}
                  </span>
                ))}
              </span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-gold" />
              <a href={`tel:${siteConfig.phoneE164}`} className="text-brand-cream-50/85 hover:text-brand-gold">{siteConfig.phone}</a>
            </li>
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href={siteConfig.googleMapsLink} target="_blank" rel="noreferrer" className="btn-primary !py-3">
              <MapPin className="h-4 w-4" /> Get Directions
            </a>
            <Link href="/reservations" className="btn-ghost !py-3">
              Reserve a Table <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-brand-gold/20 shadow-luxe lg:col-span-3">
          <iframe
            src={siteConfig.googleMapsEmbed}
            width="100%"
            height="480"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={`Map to ${siteConfig.name}`}
            className="block grayscale-[25%] contrast-[0.95]"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
