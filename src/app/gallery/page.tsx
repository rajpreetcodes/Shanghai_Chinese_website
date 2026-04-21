import Image from "next/image";
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Gallery",
  description: "A visual tour of Shanghai Chinese Cuisine — our dishes, our kitchen, our room.",
};

const images = [
  { src: "https://images.unsplash.com/photo-1623689046286-01d812cbb1b1?auto=format&fit=crop&w=900&q=80", alt: "Chilli chicken roast, caramelised and smoky", span: "row-span-2" },
  { src: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=900&q=80", alt: "Sizzling pot rice with prawns", span: "" },
  { src: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=900&q=80", alt: "Hakka noodles being wok-tossed", span: "" },
  { src: "https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=900&q=80", alt: "Flaming wok station", span: "row-span-2" },
  { src: "https://images.unsplash.com/photo-1625398407796-82650a8c135f?auto=format&fit=crop&w=900&q=80", alt: "Fresh tender prawn mongolian", span: "" },
  { src: "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=900&q=80", alt: "Hot & sour soup bowl", span: "" },
  { src: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=900&q=80", alt: "Honey chilli potato", span: "row-span-2" },
  { src: "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?auto=format&fit=crop&w=900&q=80", alt: "Spring rolls with chilli dip", span: "" },
  { src: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80", alt: "Kung Pao chicken with peanuts", span: "" },
  { src: "https://images.unsplash.com/photo-1568158879083-c42860933ed7?auto=format&fit=crop&w=900&q=80", alt: "Date pancake with ice cream dessert", span: "" },
  { src: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80", alt: "Restaurant interior with warm lanterns", span: "row-span-2" },
  { src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80", alt: "Chef plating final dish", span: "" },
];

export default function GalleryPage() {
  return (
    <>
      <PageHeader eyebrow="Gallery" title="The Room & The Plates" chinese="画廊" devanagari="गैलरी">
        Moments from the kitchen, the wok, and the tables of Vile Parle.
      </PageHeader>

      <section className="bg-brand-cream-50 py-24 md:py-28">
        <div className="container-luxe">
          <div className="grid auto-rows-[220px] grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 md:gap-5">
            {images.map((img, i) => (
              <figure
                key={i}
                className={`group relative overflow-hidden rounded-2xl shadow-sm ${img.span}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-green-900/60 via-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <figcaption className="absolute inset-x-0 bottom-0 translate-y-4 p-4 text-xs uppercase tracking-widest text-brand-cream-50 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {img.alt}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
