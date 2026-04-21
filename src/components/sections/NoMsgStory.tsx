"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Leaf, Droplet, Flame, Heart } from "lucide-react";

const pillars = [
  { icon: Leaf, title: "No MSG", copy: "Flavour comes from fresh aromatics, fermented sauces, and patient technique — never shortcuts." },
  { icon: Droplet, title: "Less Oil", copy: "Searing hot wok, minimal oil. You taste the ingredient, not the grease." },
  { icon: Flame, title: "Wok-Fired", copy: "Each plate cooked to order in a blazing-hot carbon-steel wok — that smoky wok-hei lives here." },
  { icon: Heart, title: "Family-Run", copy: "Fifteen years. Same hands, same kitchen, same neighbourhood that raised us." },
];

export function NoMsgStory() {
  return (
    <section className="relative overflow-hidden bg-brand-green-900 py-24 md:py-32 text-brand-cream-50">
      <div className="absolute inset-0 opacity-20">
        <Image
          src="https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=1920&q=80"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-green-900 via-brand-green-900/85 to-brand-green-900/60" />
      </div>

      <div className="container-luxe relative grid gap-16 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="eyebrow">The Shanghai Promise</p>
          <h2 className="mt-4 font-display text-5xl leading-[1.05] md:text-6xl text-balance">
            Honest Chinese, <br />
            <span className="gold-text italic">the way it's meant to taste.</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-brand-cream-50/75">
            When we opened in 2010, the standard was deep-fried, MSG-heavy, drowned in oil. We took the opposite road — fresh, prepared-to-order, letting the ingredient lead.
          </p>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-brand-cream-50/75">
            Fifteen years and three generations of Vile Parle later, that's still the rule of the house.
          </p>
          <div className="mt-10 flex items-center gap-4">
            <div className="font-chinese text-5xl font-bold text-brand-gold leading-none">15</div>
            <div className="text-sm leading-tight">
              <p className="text-brand-gold">Years</p>
              <p className="text-brand-cream-50/60">of the same kitchen</p>
            </div>
            <span className="mx-4 h-10 w-px bg-brand-gold/30" />
            <div className="font-chinese text-5xl font-bold text-brand-gold leading-none">0</div>
            <div className="text-sm leading-tight">
              <p className="text-brand-gold">MSG</p>
              <p className="text-brand-cream-50/60">always, every plate</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group rounded-2xl border border-brand-gold/15 bg-brand-green-900/60 p-7 backdrop-blur-sm transition-all duration-300 hover:border-brand-gold/40 hover:bg-brand-green-800/70"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-gold/10 text-brand-gold">
                <p.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-2xl">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-cream-50/70">{p.copy}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
