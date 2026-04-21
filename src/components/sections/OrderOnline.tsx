import { ExternalLink } from "lucide-react";
import { siteConfig } from "@/data/site-config";

const platforms = [
  { name: "Zomato", href: siteConfig.ordering.zomato, color: "#E23744" },
  { name: "Swiggy", href: siteConfig.ordering.swiggy, color: "#FC8019" },
  { name: "EazyDiner", href: siteConfig.ordering.eazydiner, color: "#C8372D" },
];

export function OrderOnline() {
  return (
    <section className="relative overflow-hidden bg-brand-cream py-20 md:py-24">
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-40" />
      <div className="container-luxe relative">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-8 rounded-3xl border border-brand-green-900/10 bg-brand-cream-100 p-10 shadow-sm md:flex-row md:p-12">
          <div className="max-w-md">
            <p className="eyebrow !text-brand-red">Prefer Home?</p>
            <h2 className="mt-3 font-display text-4xl text-brand-green-900 md:text-5xl text-balance">
              Order straight to your door.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-brand-ink/70">
              Same wok, same kitchen, delivered fast across Vile Parle, Andheri & Santacruz.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {platforms.map((p) => (
              <a
                key={p.name}
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full border border-brand-green-900/15 bg-white px-5 py-3 text-sm font-semibold text-brand-green-900 transition-all duration-200 hover:border-brand-gold/50 hover:shadow-md cursor-pointer"
                style={{ "--dot": p.color } as React.CSSProperties}
              >
                <span className="h-2 w-2 rounded-full" style={{ background: p.color }} />
                Order on {p.name}
                <ExternalLink className="h-3.5 w-3.5 opacity-60 transition-opacity group-hover:opacity-100" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
