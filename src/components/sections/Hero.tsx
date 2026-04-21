"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown, Phone, Utensils } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { Lantern, Seal } from "@/components/ui/Motifs";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-brand-green-900 pt-24">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=1920&q=80"
          alt="Wok fire over sizzling Chinese stir-fry"
          fill
          priority
          className="object-cover opacity-35"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-green-900 via-brand-green-900/70 to-brand-green-900" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(11,21,16,0.6)_100%)]" />
      </div>

      <motion.div
        className="pointer-events-none absolute left-8 top-32 hidden text-brand-gold/30 md:block"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <Lantern className="h-32 w-24" />
      </motion.div>
      <motion.div
        className="pointer-events-none absolute right-10 top-40 hidden text-brand-red/50 md:block"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <Lantern className="h-40 w-28" />
      </motion.div>

      <div className="container-luxe relative flex min-h-[calc(100vh-6rem)] flex-col items-center justify-center py-16 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="eyebrow"
        >
          <span className="mr-3 h-px w-8 bg-brand-gold inline-block align-middle" />
          Vile Parle East, Mumbai · Est. {siteConfig.establishedYear}
          <span className="ml-3 h-px w-8 bg-brand-gold inline-block align-middle" />
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-6 flex items-baseline justify-center gap-5 flex-wrap"
        >
          <span className="font-devanagari text-4xl md:text-5xl lg:text-6xl text-brand-cream-50/90">शांघाय</span>
          <span className="hidden h-10 w-px bg-brand-gold/40 md:block" />
          <span className="font-chinese text-5xl md:text-7xl font-bold text-brand-gold">上海</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="mt-4 font-display text-6xl text-brand-cream-50 leading-[0.95] md:text-8xl lg:text-[8.5rem] text-balance"
        >
          Shanghai
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mx-auto mt-6 flex items-center gap-4"
        >
          <span className="h-px w-20 bg-brand-gold" />
          <span className="font-display text-xl italic text-brand-red tracking-widest md:text-2xl">Chinese Cuisine</span>
          <span className="h-px w-20 bg-brand-gold" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-brand-cream-50/80 md:text-lg text-balance"
        >
          Fifteen years of honest, wok-fired Indo-Chinese. No MSG. Less oil. Just flavour — slow-built, served fast.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link href="/menu" className="btn-primary">
            <Utensils className="h-4 w-4" /> View the Menu
          </Link>
          <a href={`tel:${siteConfig.phoneE164}`} className="btn-ghost">
            <Phone className="h-4 w-4" /> Order by Phone
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="pointer-events-none absolute right-6 bottom-28 hidden md:block"
        >
          <Seal className="h-20 w-20 rotate-6 drop-shadow-2xl" />
        </motion.div>

        <motion.a
          href="#signature"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 6, 0] }}
          transition={{ opacity: { duration: 1, delay: 1.3 }, y: { duration: 2, repeat: Infinity, ease: "easeInOut" } }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-brand-gold/80 hover:text-brand-gold cursor-pointer"
          aria-label="Scroll to signature dishes"
        >
          <ChevronDown className="h-6 w-6" />
        </motion.a>
      </div>
    </section>
  );
}
