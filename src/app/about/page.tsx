import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ArrowRight, Flame, Leaf, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Since 2010, Shanghai Chinese Cuisine has served honest Indo-Chinese food on Ram Mandir Road, Vile Parle East — no MSG, less oil, always prepared fresh.",
};

const milestones = [
  { year: "2010", title: "The doors open", copy: "A small kitchen on Ram Mandir Road with a carbon-steel wok and a single promise: no shortcuts." },
  { year: "2014", title: "Pot Rice arrives", copy: "Our sizzling clay-pot signature joins the menu. It hasn't left since." },
  { year: "2018", title: "Delivery city-wide", copy: "Regulars outside Vile Parle want our plates at home. Zomato and Swiggy make it happen." },
  { year: "2025", title: "Fifteen years in", copy: "Same kitchen, same family, same rule: fresh, honest, flavour-forward." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="Our Story" title="Since 2010" chinese="故事" devanagari="कहानी">
        A small family kitchen that became a Vile Parle ritual.
      </PageHeader>

      <section className="bg-brand-cream-50 py-24 md:py-32">
        <div className="container-luxe grid gap-16 lg:grid-cols-2 lg:items-center">
          <div className="relative order-last lg:order-first">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-luxe">
              <Image
                src="https://images.unsplash.com/photo-1625398407796-82650a8c135f?auto=format&fit=crop&w=900&q=80"
                alt="Chef tossing a wok of stir-fried noodles"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -right-4 -bottom-6 hidden md:block">
              <div className="flex h-36 w-36 rotate-6 flex-col items-center justify-center rounded-2xl bg-brand-red text-brand-cream-50 shadow-xl">
                <span className="font-chinese text-4xl font-bold">2010</span>
                <span className="mt-1 text-[10px] uppercase tracking-widest">Since</span>
              </div>
            </div>
          </div>

          <div>
            <p className="eyebrow">The kitchen philosophy</p>
            <h2 className="mt-4 font-display text-5xl leading-[1.05] text-brand-green-900 md:text-6xl text-balance">
              Flavour earned, not faked.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-brand-ink/75">
              We opened in 2010 with a simple conviction: great Chinese food doesn't need MSG, doesn't need to swim in oil, and doesn't need shortcuts. It needs a hot wok, honest ingredients, and the patience to let aromatics do their work.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-brand-ink/75">
              Fifteen years later, our kitchen is still small, our menu still hand-tended, and our regulars still call by first name. That's how we know we've kept the promise.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-6">
              {[
                { Icon: Leaf, label: "No MSG" },
                { Icon: Flame, label: "Wok-Fired" },
                { Icon: Heart, label: "Family-Run" },
              ].map((v) => (
                <div key={v.label} className="rounded-2xl border border-brand-green-900/10 bg-white p-5">
                  <v.Icon className="h-5 w-5 text-brand-red" />
                  <p className="mt-3 font-display text-lg text-brand-green-900">{v.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-green-900 py-24 md:py-32 text-brand-cream-50">
        <div className="container-luxe">
          <p className="eyebrow text-center">Fifteen years, four chapters</p>
          <h2 className="mt-4 text-center font-display text-5xl md:text-6xl text-balance">
            A <em className="gold-text">slow-simmered</em> history.
          </h2>

          <ol className="mx-auto mt-16 max-w-4xl">
            {milestones.map((m, i) => (
              <li key={m.year} className="relative flex gap-8 pb-12 last:pb-0">
                <div className="flex flex-col items-center">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-brand-gold/30 bg-brand-green-800 font-chinese text-xs font-bold text-brand-gold">
                    {m.year}
                  </span>
                  {i < milestones.length - 1 && <span className="mt-2 w-px flex-1 bg-brand-gold/20" />}
                </div>
                <div className="pb-2 pt-2">
                  <h3 className="font-display text-2xl md:text-3xl">{m.title}</h3>
                  <p className="mt-2 max-w-xl text-base leading-relaxed text-brand-cream-50/75">{m.copy}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-16 text-center">
            <Link href="/menu" className="btn-primary">
              Taste What We Mean <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
