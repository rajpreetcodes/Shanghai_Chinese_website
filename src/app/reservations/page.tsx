import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ReservationForm } from "@/components/forms/ReservationForm";
import { siteConfig } from "@/data/site-config";
import { Phone, Clock, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Reservations",
  description: "Reserve your table at Shanghai Chinese Cuisine, Vile Parle East. Lunch 12–3 PM · Dinner 7–11:30 PM.",
};

export default function ReservationsPage() {
  return (
    <>
      <PageHeader eyebrow="Reservations" title="Save your seat" chinese="预订" devanagari="आरक्षण">
        A quiet corner, a busy Friday, or a table of twelve — tell us what you need.
      </PageHeader>

      <section className="bg-brand-cream-50 py-20 md:py-24">
        <div className="container-luxe grid gap-10 lg:grid-cols-[2fr_1fr]">
          <ReservationForm />

          <aside className="space-y-5">
            <div className="rounded-3xl border border-brand-gold/25 bg-brand-green-900 p-7 text-brand-cream-50 shadow-luxe">
              <p className="eyebrow">Prefer to call?</p>
              <a href={`tel:${siteConfig.phoneE164}`} className="mt-3 block font-display text-3xl text-brand-gold hover:text-brand-gold-400">
                {siteConfig.phone}
              </a>
              <p className="mt-3 text-sm text-brand-cream-50/70">
                Fastest way to secure a table on a busy evening.
              </p>
              <a href={`tel:${siteConfig.phoneE164}`} className="btn-primary mt-5 w-full">
                <Phone className="h-4 w-4" /> Call Now
              </a>
            </div>

            <div className="rounded-3xl border border-brand-green-900/10 bg-white p-7 shadow-sm">
              <p className="eyebrow">Good to know</p>
              <ul className="mt-4 space-y-4 text-sm leading-relaxed text-brand-ink/80">
                <li className="flex gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                  <span>
                    <strong className="text-brand-green-900">Kitchen timings</strong> · Lunch 12–3 PM & Dinner 7–11:30 PM, all 7 days.
                  </span>
                </li>
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                  <span>
                    <strong className="text-brand-green-900">Location</strong> · Ram Mandir Road, Vile Parle (East) — a 5-min walk from the station.
                  </span>
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                  <span>
                    <strong className="text-brand-green-900">Confirmation</strong> · We call or WhatsApp within 30 minutes during business hours.
                  </span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
