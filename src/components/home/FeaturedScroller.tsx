"use client";

import { useRef, useEffect } from "react";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/shop/ProductCard";
import gsap from "gsap";

export function FeaturedScroller() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const featured = products.slice(0, 5);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!sectionRef.current || !scrollRef.current) return;

      const totalWidth = scrollRef.current.scrollWidth;
      const viewportWidth = window.innerWidth;
      const amountToScroll = totalWidth - viewportWidth;

      if (amountToScroll > 0) {
        gsap.to(scrollRef.current, {
          x: -amountToScroll,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            pin: true,
            scrub: 1,
            start: "top top",
            end: () => `+=${amountToScroll}`,
            invalidateOnRefresh: true,
          },
        });
      }

      // Staggered entrance
      gsap.from(cardsRef.current, {
        y: 60,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 overflow-hidden bg-bg-base">
      <div className="max-w-screen-2xl mx-auto px-6 mb-12 flex justify-between items-end">
        <h2 className="text-heading">Featured Pieces</h2>
        <span className="text-caption text-ink-tertiary">01 — 05</span>
      </div>

      <div 
        ref={scrollRef}
        className="flex gap-12 px-6 md:px-[max(1.5rem,calc((100vw-1536px)/2+1.5rem))] will-change-transform"
      >
        {featured.map((product, i) => (
          <div
            key={product.id}
            ref={(el) => { cardsRef.current[i] = el; }}
            className="min-w-[320px] md:min-w-[480px]"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}
