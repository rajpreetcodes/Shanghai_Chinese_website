"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  const track = [...testimonials, ...testimonials];
  return (
    <section className="relative overflow-hidden bg-brand-cream-50 py-24 md:py-32">
      <div className="container-luxe">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">The Regulars</p>
          <h2 className="mt-4 font-display text-5xl text-brand-green-900 md:text-6xl text-balance">
            Fifteen years of <em className="text-brand-red font-normal">full tables</em>
          </h2>
          <div className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-brand-green-900/5 px-4 py-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-brand-gold text-brand-gold" />
            ))}
            <span className="ml-2 text-xs uppercase tracking-widest text-brand-ink/60">4.3 on Tripadvisor</span>
          </div>
        </div>
      </div>

      <div className="relative mt-16 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-brand-cream-50 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-brand-cream-50 to-transparent" />
        <motion.div
          className="flex w-max gap-6 animate-marquee"
          aria-hidden={false}
        >
          {track.map((t, i) => (
            <figure
              key={`${t.author}-${i}`}
              className="w-[340px] shrink-0 rounded-2xl border border-brand-green-900/10 bg-white p-7 shadow-sm md:w-[420px]"
            >
              <Quote className="h-6 w-6 text-brand-red/40" />
              <blockquote className="mt-4 font-display text-lg leading-snug text-brand-ink/85 text-balance">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-5 flex items-center justify-between border-t border-brand-green-900/10 pt-4 text-xs">
                <span className="font-semibold text-brand-green-900">{t.author}</span>
                {t.source && <span className="uppercase tracking-widest text-brand-gold">{t.source}</span>}
              </figcaption>
            </figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
