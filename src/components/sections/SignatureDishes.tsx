"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Flame, Star } from "lucide-react";
import { CloudBrocade } from "@/components/ui/Motifs";

const dishes = [
  {
    name: "Shanghai Chicken",
    chinese: "上海鸡",
    description: "Our namesake. Tender chicken slow-glazed in our dark house sauce — smoky, rich, unforgettable.",
    price: 420,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=80",
    tag: "House Signature",
  },
  {
    name: "Triple Schezwan Fried Rice",
    chinese: "三重炒饭",
    description: "Egg, chicken and prawn wok-tossed with our house Schezwan. The family-table favourite.",
    price: 380,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=80",
    tag: "Most Ordered",
  },
  {
    name: "Fresh Tender Prawn Mongolian",
    chinese: "蒙古虾",
    description: "Sweet, plump prawns in our Mongolian glaze. A dish our regulars travel across Mumbai for.",
    price: 480,
    image: "https://images.unsplash.com/photo-1625398407796-82650a8c135f?auto=format&fit=crop&w=900&q=80",
    tag: "Chef's Choice",
  },
  {
    name: "Shanghai Pot Rice",
    chinese: "上海煲仔饭",
    description: "A sizzling clay-pot ritual — rice, egg, chicken, prawn layered with our signature sauce.",
    price: 420,
    image: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=900&q=80",
    tag: "House Signature",
  },
];

const imageMap: Record<string, string> = {
  "Shanghai Chicken": "https://images.unsplash.com/photo-1623689046286-01d812cbb1b1?auto=format&fit=crop&w=900&q=80",
  "Triple Schezwan Fried Rice": "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=80",
  "Fresh Tender Prawn Mongolian": "https://images.unsplash.com/photo-1625398407796-82650a8c135f?auto=format&fit=crop&w=900&q=80",
  "Shanghai Pot Rice": "https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=900&q=80",
};

export function SignatureDishes() {
  return (
    <section id="signature" className="relative overflow-hidden bg-brand-cream-50 py-24 md:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 text-brand-green-900/8 opacity-50">
        <CloudBrocade className="h-16 w-full" />
      </div>

      <div className="container-luxe">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">
            <span className="mr-3 h-px w-8 bg-brand-gold inline-block align-middle" />
            The Signatures
            <span className="ml-3 h-px w-8 bg-brand-gold inline-block align-middle" />
          </p>
          <h2 className="mt-4 font-display text-5xl text-brand-green-900 md:text-6xl text-balance">
            Four dishes people <em className="text-brand-red font-normal">come back for</em>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-brand-ink/70 md:text-lg">
            Fifteen years in, these are the plates our regulars order before they sit down.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:gap-10">
          {dishes.map((dish, i) => (
            <motion.article
              key={dish.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-3xl bg-brand-green-900 shadow-luxe"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={imageMap[dish.name] ?? dish.image}
                  alt={dish.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-green-900 via-brand-green-900/30 to-transparent" />
                <div className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full border border-brand-gold/40 bg-brand-green-900/85 px-3 py-1 text-[10px] uppercase tracking-widest text-brand-gold backdrop-blur-sm">
                  <Star className="h-3 w-3" /> {dish.tag}
                </div>
              </div>

              <div className="relative p-7 md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-chinese text-lg text-brand-gold/70">{dish.chinese}</p>
                    <h3 className="mt-1 font-display text-3xl text-brand-cream-50">{dish.name}</h3>
                  </div>
                  <p className="font-numeral text-2xl text-brand-gold whitespace-nowrap">
                    ₹{dish.price}
                  </p>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-brand-cream-50/75">
                  {dish.description}
                </p>
                <div className="mt-6 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-brand-gold/70">
                    <Flame className="h-3.5 w-3.5" /> Wok-fired
                  </span>
                  <Link
                    href="/menu"
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-brand-gold hover:text-brand-gold-400 transition-colors"
                  >
                    Full Menu <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link href="/menu" className="btn-dark">
            Explore the Full Menu <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
