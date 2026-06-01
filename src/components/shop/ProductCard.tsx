"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link 
      href={`/shop/${product.slug}`}
      className="group flex flex-col gap-5"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-cursor="VIEW"
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-bg-sunken rounded-sm shadow-sm transition-shadow duration-700 group-hover:shadow-xl">
        {/* Primary Image */}
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className={`object-cover transition-all duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)] ${
            isHovered ? "scale-[1.03] blur-[2px] opacity-40" : "scale-100 blur-0 opacity-100"
          }`}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
        />
        
        {/* Secondary Image (Hover) */}
        {product.images.length > 1 && (
          <Image
            src={product.images[1]}
            alt={`${product.name} alternate view`}
            fill
            className={`object-cover absolute inset-0 transition-all duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              isHovered ? "opacity-100 scale-100" : "opacity-0 scale-[1.03]"
            }`}
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          />
        )}

        {/* Overlay Label */}
        <div className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ${isHovered ? "opacity-100 backdrop-blur-[2px]" : "opacity-0 backdrop-blur-0"}`}>
          <span className="text-caption-caps text-white bg-ink-primary/80 px-6 py-3 backdrop-blur-md rounded-full transform translate-y-8 group-hover:translate-y-0 transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]">
            View Details
          </span>
        </div>
      </div>

      {/* Info Container */}
      <div className="flex flex-col gap-1.5 transition-transform duration-500 group-hover:translate-x-1">
        <div className="flex justify-between items-baseline gap-4">
          <h3 className="text-body font-medium truncate tracking-tight">{product.name}</h3>
          <span className="text-body font-light">${product.price}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-mono text-ink-tertiary/60 uppercase tracking-widest">{product.dropCode}</span>
          <div className="h-[1px] w-4 bg-line" />
          <span className="text-mono text-ink-tertiary/60 uppercase tracking-widest">Limited</span>
        </div>
      </div>
    </Link>
  );
}
