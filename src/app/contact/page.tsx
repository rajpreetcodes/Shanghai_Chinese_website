import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, MessageCircle, ExternalLink } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Contact & Visit",
  description: `Visit Shanghai Chinese Cuisine at ${siteConfig.address.line1}, ${siteConfig.address.line2}. Call ${siteConfig.phone} or order on Zomato, Swiggy, EazyDiner.`,
};

const platforms = [
  { name: "Zomato", href: siteConfig.ordering.zomato, dot: "#E23744" },
  { name: "Swiggy", href: siteConfig.ordering.swiggy, dot: "#FC8019" },
  { name: "EazyDiner", href: siteConfig.ordering.eazydiner, dot: "#C8372D" },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Find Us" title="Come on over" chinese="联系" devanagari="संपर्क">
        On Ram Mandir Road since 2010, a five-minute walk from Vile Parle station.
      </PageHeader>

      <section className="bg-brand-cream-50 py-20 md:py-24">
        <div className="container-luxe grid gap-10 lg:grid-cols-5">
          <div className="space-y-5 lg:col-span-2">
            <div className="rounded-3xl border border-brand-green-900/10 bg-white p-7 shadow-sm">
              <p className="eyebrow">Address</p>
              <div className="mt-4 flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                <div className="text-sm leading-relaxed text-brand-ink/85">
                  <p className="font-semibold text-brand-green-900">{siteConfig.name}</p>
                  <p className="mt-1">{siteConfig.address.line1}</p>
                  <p>{siteConfig.address.line2}</p>
                  <p>{siteConfig.address.city} – {siteConfig.address.pincode}</p>
                  <p className="mt-2 text-brand-ink/60">{siteConfig.address.landmark}</p>
                </div>
              </div>
              <a href={siteConfig.googleMapsLink} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-red hover:text-brand-red-600">
                Open in Google Maps <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a href={`tel:${siteConfig.phoneE164}`} className="group flex items-start gap-3 rounded-2xl border border-brand-green-900/10 bg-white p-5 shadow-sm transition-all hover:border-brand-gold/40 hover:shadow-md cursor-pointer">
                <Phone className="mt-0.5 h-5 w-5 text-brand-gold" />
                <div>
                  <p className="eyebrow !text-[10px]">Call</p>
                  <p className="mt-1 font-semibold text-brand-green-900">{siteConfig.phone}</p>
                </div>
              </a>
              <a href={`https://wa.me/${siteConfig.phoneE164}`} target="_blank" rel="noreferrer" className="group flex items-start gap-3 rounded-2xl border border-brand-green-900/10 bg-white p-5 shadow-sm transition-all hover:border-brand-gold/40 hover:shadow-md cursor-pointer">
                <MessageCircle className="mt-0.5 h-5 w-5 text-brand-gold" />
                <div>
                  <p className="eyebrow !text-[10px]">WhatsApp</p>
                  <p className="mt-1 font-semibold text-brand-green-900">Chat with us</p>
                </div>
              </a>
              <a href={`mailto:${siteConfig.email}`} className="group flex items-start gap-3 rounded-2xl border border-brand-green-900/10 bg-white p-5 shadow-sm transition-all hover:border-brand-gold/40 hover:shadow-md cursor-pointer sm:col-span-2">
                <Mail className="mt-0.5 h-5 w-5 text-brand-gold" />
                <div>
                  <p className="eyebrow !text-[10px]">Email</p>
                  <p className="mt-1 font-semibold text-brand-green-900">{siteConfig.email}</p>
                </div>
              </a>
            </div>

            <div className="rounded-3xl border border-brand-green-900/10 bg-white p-7 shadow-sm">
              <p className="eyebrow flex items-center gap-2"><Clock className="h-3.5 w-3.5" /> Hours</p>
              <div className="mt-4 space-y-2 text-sm">
                {siteConfig.hours.map((h) => (
                  <div key={h.label} className="flex items-center justify-between border-b border-brand-green-900/8 pb-2 last:border-0 last:pb-0">
                    <span className="uppercase tracking-widest text-brand-gold text-xs">{h.label}</span>
                    <span className="font-numeral text-brand-green-900">{h.value}</span>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs text-brand-ink/60">{siteConfig.hoursNote}</p>
            </div>

            <div className="rounded-3xl border border-brand-green-900/10 bg-brand-green-900 p-7 text-brand-cream-50 shadow-sm">
              <p className="eyebrow">Order Online</p>
              <p className="mt-2 text-sm text-brand-cream-50/75">Delivery across Vile Parle, Santacruz & Andheri.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {platforms.map((p) => (
                  <a key={p.name} href={p.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-brand-gold/30 bg-brand-green-800 px-4 py-2 text-xs font-semibold uppercase tracking-widest transition-colors hover:border-brand-gold hover:bg-brand-green-700 cursor-pointer">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: p.dot }} />
                    {p.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-brand-green-900/10 shadow-luxe lg:col-span-3">
            <iframe
              src={siteConfig.googleMapsEmbed}
              width="100%"
              height="100%"
              style={{ minHeight: 600, border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Map to ${siteConfig.name}`}
              className="block"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  );
}
