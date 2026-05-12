"use client";

import { useRef } from "react";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/shop/ProductCard";
export function FeaturedScroller() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const featured = products.slice(0, 5);

  return (
    <section className="py-32 overflow-hidden">
      <div className="max-w-screen-2xl mx-auto px-6 mb-12 flex justify-between items-end">
        <h2 className="text-heading">Featured Pieces</h2>
        <span className="text-caption text-ink-tertiary">01 — 05</span>
      </div>

      <div 
        ref={scrollRef}
        className="flex gap-8 overflow-x-auto pb-12 px-[max(1.5rem,calc((100vw-1536px)/2+1.5rem))] scrollbar-hide snap-x snap-mandatory"
      >
        {featured.map((product) => (
          <div key={product.id} className="min-w-[300px] md:min-w-[450px] snap-start">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}
