"use client";

import { useMemo, useState } from "react";
import { Leaf, Drumstick, Flame, Star, Search } from "lucide-react";
import { menu, type Diet } from "@/data/menu";
import { cn } from "@/lib/utils";

type Filter = "all" | Diet;

export function MenuClient() {
  const [activeCat, setActiveCat] = useState<string>(menu[0].id);
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return menu.map((cat) => ({
      ...cat,
      items: cat.items.filter((it) => {
        if (filter !== "all" && it.diet !== filter) return false;
        if (!q) return true;
        return it.name.toLowerCase().includes(q) || (it.description ?? "").toLowerCase().includes(q);
      }),
    }));
  }, [filter, query]);

  const visibleCats = filtered.filter((c) => c.items.length > 0);
  const activeCategory = visibleCats.find((c) => c.id === activeCat) ?? visibleCats[0];

  return (
    <div className="container-luxe pb-24">
      <div className="sticky top-20 z-30 mt-8 flex flex-col gap-4 rounded-3xl border border-brand-green-900/10 bg-brand-cream-50/95 p-4 shadow-sm backdrop-blur-md md:flex-row md:items-center md:gap-6 md:p-5">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-ink/40" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a dish or ingredient…"
            className="w-full rounded-full border border-brand-green-900/15 bg-white py-3 pl-11 pr-4 text-sm text-brand-ink placeholder:text-brand-ink/40 focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/30"
            aria-label="Search menu"
          />
        </div>

        <div className="flex items-center gap-2 rounded-full bg-brand-green-900/5 p-1">
          {([
            { id: "all", label: "All" },
            { id: "veg", label: "Veg", Icon: Leaf },
            { id: "non-veg", label: "Non-Veg", Icon: Drumstick },
          ] as const).map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id as Filter)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-widest transition-all cursor-pointer",
                filter === f.id
                  ? "bg-brand-green-900 text-brand-cream-50 shadow-md"
                  : "text-brand-ink/60 hover:text-brand-green-900"
              )}
            >
              {"Icon" in f && f.Icon ? <f.Icon className="h-3.5 w-3.5" /> : null}
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[240px_1fr]">
        <aside className="lg:sticky lg:top-48 lg:self-start">
          <p className="eyebrow">Categories</p>
          <nav className="mt-4 flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
            {visibleCats.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCat(cat.id);
                  document.getElementById(`cat-${cat.id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className={cn(
                  "group flex min-w-max items-center gap-3 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-medium transition-all cursor-pointer lg:justify-start lg:rounded-xl",
                  activeCategory?.id === cat.id
                    ? "bg-brand-green-900 text-brand-cream-50"
                    : "text-brand-ink/70 hover:bg-brand-green-900/5 hover:text-brand-green-900"
                )}
              >
                {cat.titleChinese && (
                  <span className="font-chinese text-xs opacity-60">{cat.titleChinese}</span>
                )}
                <span>{cat.title}</span>
                <span className="ml-auto hidden text-[10px] opacity-60 lg:inline">{cat.items.length}</span>
              </button>
            ))}
          </nav>
        </aside>

        <div className="space-y-16">
          {visibleCats.map((cat) => (
            <section key={cat.id} id={`cat-${cat.id}`} className="scroll-mt-48">
              <div className="flex items-baseline justify-between gap-6 border-b border-brand-gold/30 pb-5">
                <div>
                  {cat.titleChinese && (
                    <p className="font-chinese text-2xl text-brand-gold">{cat.titleChinese}</p>
                  )}
                  <h2 className="mt-1 font-display text-4xl text-brand-green-900 md:text-5xl">
                    {cat.title}
                  </h2>
                </div>
                <p className="font-numeral text-xs uppercase tracking-widest text-brand-ink/40">
                  {cat.items.length} {cat.items.length === 1 ? "item" : "items"}
                </p>
              </div>

              <ul className="mt-8 divide-y divide-brand-green-900/8">
                {cat.items.map((item) => (
                  <li key={item.name} className="group py-6">
                    <div className="flex items-start gap-3">
                      <span
                        className={cn(
                          "mt-2 flex h-4 w-4 items-center justify-center rounded-sm border",
                          item.diet === "veg"
                            ? "border-green-700 text-green-700"
                            : "border-red-700 text-red-700"
                        )}
                        aria-label={item.diet === "veg" ? "Vegetarian" : "Non-Vegetarian"}
                      >
                        <span className={cn(
                          "h-2 w-2 rounded-full",
                          item.diet === "veg" ? "bg-green-700" : "bg-red-700"
                        )} />
                      </span>

                      <div className="flex flex-1 items-baseline gap-2 menu-dots">
                        <div className="flex-shrink-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-display text-xl text-brand-green-900">{item.name}</h3>
                            {item.signature && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-brand-gold/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-brand-gold-600">
                                <Star className="h-3 w-3" /> Signature
                              </span>
                            )}
                            {item.spicy && (
                              <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-widest text-brand-red">
                                <Flame className="h-3 w-3" /> Spicy
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex-shrink-0 text-right">
                        {item.priceHalf && (
                          <p className="font-numeral text-sm text-brand-ink/60">H ₹{item.priceHalf}</p>
                        )}
                        <p className="font-numeral text-xl text-brand-green-900">₹{item.priceFull}</p>
                      </div>
                    </div>
                    {item.description && (
                      <p className="mt-2 ml-7 text-sm leading-relaxed text-brand-ink/65 max-w-2xl">
                        {item.description}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}

          {visibleCats.length === 0 && (
            <div className="rounded-2xl border border-brand-green-900/10 bg-white py-24 text-center">
              <p className="font-display text-2xl text-brand-green-900">No dishes match your search.</p>
              <button
                onClick={() => { setQuery(""); setFilter("all"); }}
                className="mt-4 text-sm uppercase tracking-widest text-brand-red hover:text-brand-red-600 cursor-pointer"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
