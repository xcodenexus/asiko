"use client";

import { use } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/shop/ProductCard";
import { useState } from "react";
import { motion } from "framer-motion";
import { useCartStore } from "@/lib/cart-store";

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const product = products.find((p) => p.slug === slug);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const { addItem } = useCartStore();

  if (!product) notFound();

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="max-w-screen-2xl mx-auto px-6 py-12 md:py-20">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
        
        {/* Left: Image Gallery (60%) */}
        <div className="lg:w-[60%] space-y-4">
          {product.images.map((img, idx) => (
            <div key={idx} className="relative aspect-[3/4] w-full bg-bg-sunken overflow-hidden rounded-sm">
              <Image
                src={img}
                alt={`${product.name} view ${idx + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 60vw"
                priority={idx === 0}
              />
            </div>
          ))}
        </div>

        {/* Right: Product Info (40%) */}
        <div className="lg:w-[40%] lg:sticky lg:top-32 h-fit space-y-10">
          <div className="space-y-4">
            <nav className="text-caption text-ink-tertiary flex gap-2">
              <span className="uppercase tracking-widest">Drop 03</span>
              <span>/</span>
              <span className="uppercase tracking-widest">{product.category}</span>
            </nav>
            <h1 className="text-display-md">{product.name}</h1>
            <p className="text-heading text-ink-primary">${product.price}</p>
            
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-bg-sunken border border-line rounded-sm mt-4">
              <span className="text-mono text-ink-secondary">Dropped {product.dropCode}</span>
              <motion.div 
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="w-2 h-2 rounded-full bg-accent shadow-[0_0_8px_rgba(184,71,44,0.5)]"
              />
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-body-lg text-ink-secondary leading-relaxed">
              {product.description}
            </p>
            <div className="pt-6 border-t border-line space-y-4">
              <p className="text-caption text-ink-tertiary uppercase tracking-widest">Composition</p>
              <p className="text-body text-ink-primary">{product.composition}</p>
            </div>
            <div className="space-y-4">
              <p className="text-caption text-ink-tertiary uppercase tracking-widest">Provenance</p>
              <p className="text-body text-ink-primary">{product.madeIn}</p>
            </div>
          </div>

          {/* Size Selector */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <p className="text-caption text-ink-tertiary uppercase tracking-widest">Select Size</p>
              <button className="text-caption text-ink-tertiary underline underline-offset-4 hover:text-ink-primary">Size Guide</button>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`py-4 text-body border transition-all duration-300 ${
                    selectedSize === size
                      ? "bg-ink-primary text-bg-base border-ink-primary"
                      : "border-line text-ink-secondary hover:border-ink-primary"
                  } rounded-none`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Add to Bag */}
          <div className="space-y-4">
            <button 
              disabled={!selectedSize}
              onClick={() => selectedSize && addItem(product, selectedSize)}
              className="w-full bg-ink-primary text-bg-base py-5 text-body uppercase tracking-widest hover:bg-ink-secondary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              {selectedSize ? "Add to bag" : "Select a size"}
            </button>
            <p className="text-caption text-ink-tertiary text-center">
              Held in 14 carts right now
            </p>
          </div>

          {/* Accordions (Placeholders for now) */}
          <div className="border-t border-line divide-y divide-line">
            {["Care", "Shipping & Returns"].map((item) => (
              <details key={item} className="group py-4">
                <summary className="flex justify-between items-center list-none cursor-pointer text-body uppercase tracking-widest text-ink-secondary group-open:text-ink-primary transition-colors">
                  {item}
                  <span className="text-xl group-open:rotate-45 transition-transform">+</span>
                </summary>
                <div className="pt-4 text-body text-ink-tertiary leading-relaxed">
                  Carefully crafted to last for generations. Standard shipping arrives in 5-7 business days. Returns accepted within 14 days of delivery.
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-40 pt-20 border-t border-line">
          <h2 className="text-heading mb-12">From the Same Drop</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
