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
      className="group flex flex-col gap-4"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={() => setIsHovered(true)}
      onTouchEnd={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-bg-sunken rounded-sm">
        {/* Primary Image */}
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className={`object-cover transition-opacity duration-500 ease-out ${
            isHovered && product.images.length > 1 ? "opacity-0" : "opacity-100"
          }`}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
        />
        
        {/* Secondary Image (Hover) */}
        {product.images.length > 1 && (
          <Image
            src={product.images[1]}
            alt={`${product.name} alternate view`}
            fill
            className={`object-cover absolute inset-0 transition-opacity duration-500 ease-out ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          />
        )}
      </div>

      {/* Info Container */}
      <div className="flex flex-col gap-1">
        <div className="flex justify-between items-baseline gap-4">
          <h3 className="text-body font-medium truncate">{product.name}</h3>
          <span className="text-body">${product.price}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-mono text-ink-tertiary">{product.dropCode}</span>
        </div>
      </div>
    </Link>
  );
}
