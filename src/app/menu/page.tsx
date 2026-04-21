import type { Metadata } from "next";
import { MenuClient } from "@/components/menu/MenuClient";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore the full Shanghai Chinese Cuisine menu — starters, soups, Hakka & Schezwan noodles, pot rice, seafood, and signature dishes. No MSG, less oil.",
};

export default function MenuPage() {
  return (
    <>
      <PageHeader eyebrow="The Menu" title="What's Cooking" chinese="菜单" devanagari="मेन्यू">
        Hand-rolled spring rolls to sizzling pot rice. Every plate wok-fired to order — no MSG, less oil, always fresh.
      </PageHeader>
      <MenuClient />
    </>
  );
}
