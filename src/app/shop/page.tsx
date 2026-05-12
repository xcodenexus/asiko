"use client";

import { useState } from "react";
import { products, type Product } from "@/lib/products";
import { ProductCard } from "@/components/shop/ProductCard";

type Category = "All" | "outerwear" | "tops" | "bottoms" | "accessories";
type SortOption = "Newest" | "Price low-high" | "Price high-low";

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [activeSort, setActiveSort] = useState<SortOption>("Newest");

  const categories: { label: string; value: Category }[] = [
    { label: "All", value: "All" },
    { label: "Outerwear", value: "outerwear" },
    { label: "Tops", value: "tops" },
    { label: "Bottoms", value: "bottoms" },
    { label: "Accessories", value: "accessories" },
  ];

  const filteredProducts = products
    .filter((p) => activeCategory === "All" || p.category === activeCategory)
    .sort((a, b) => {
      if (activeSort === "Price low-high") return a.price - b.price;
      if (activeSort === "Price high-low") return b.price - a.price;
      return 0; // "Newest" - default order for now
    });

  return (
    <div className="max-w-screen-2xl mx-auto px-6 py-20">
      {/* Header */}
      <header className="mb-20 max-w-2xl">
        <h1 className="text-display-lg mb-6">Drop 03 — Harmattan</h1>
        <p className="text-body-lg text-ink-secondary">
          A collection for the shifting winds. Built in Lagos for the moments that bridge the heat of the day and the chill of the evening. Heavy wools meet breathable linens in a study of transition.
        </p>
      </header>

      {/* Filters & Sorting */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16 pb-6 border-b border-line">
        <div className="flex flex-wrap gap-x-8 gap-y-4">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`text-body transition-colors relative pb-1 ${
                activeCategory === cat.value ? "text-ink-primary" : "text-ink-tertiary hover:text-ink-secondary"
              }`}
            >
              {cat.label}
              {activeCategory === cat.value && (
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-ink-primary" />
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <span className="text-caption text-ink-tertiary uppercase tracking-widest">Sort by</span>
          <select 
            value={activeSort}
            onChange={(e) => setActiveSort(e.target.value as SortOption)}
            className="bg-transparent text-body outline-none cursor-pointer"
          >
            <option value="Newest">Newest</option>
            <option value="Price low-high">Price low-high</option>
            <option value="Price high-low">Price high-low</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="py-32 text-center">
          <p className="text-body text-ink-tertiary italic">No pieces found in this category yet.</p>
        </div>
      )}
    </div>
  );
}
