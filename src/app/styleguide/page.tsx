"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/shop/ProductCard";

export default function StyleguidePage() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  if (!mounted) return <div className="min-h-screen bg-bg-base" />;

  return (
    <div className="min-h-screen p-8 md:p-16 lg:p-24 max-w-7xl mx-auto space-y-32">
      <header className="flex justify-between items-end border-b border-line pb-8">
        <div>
          <h1 className="text-display-lg mb-2">ÀSÌKÒ</h1>
          <p className="text-body-lg text-ink-secondary">Design System & Typography</p>
        </div>
        <div className="flex gap-4">
          <button
            onClick={() => setTheme("light")}
            className={`px-4 py-2 text-caption-caps border border-line transition-colors ${
              theme === "light" ? "bg-ink-primary text-bg-base" : "hover:bg-bg-raised"
            }`}
          >
            Daybreak
          </button>
          <button
            onClick={() => setTheme("dusk")}
            className={`px-4 py-2 text-caption-caps border border-line transition-colors ${
              theme === "dusk" ? "bg-ink-primary text-bg-base" : "hover:bg-bg-raised"
            }`}
          >
            Dusk
          </button>
        </div>
      </header>

      <section>
        <h2 className="text-heading mb-8 border-b border-line pb-4 flex items-center gap-2">
          <span>À</span> Colors
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          <ColorSwatch name="Background Base" variable="--color-bg-base" hex="bg-bg-base" border />
          <ColorSwatch name="Background Raised" variable="--color-bg-raised" hex="bg-bg-raised" border />
          <ColorSwatch name="Background Sunken" variable="--color-bg-sunken" hex="bg-bg-sunken" border />
          <ColorSwatch name="Ink Primary" variable="--color-ink-primary" hex="bg-ink-primary" />
          <ColorSwatch name="Ink Secondary" variable="--color-ink-secondary" hex="bg-ink-secondary" />
          <ColorSwatch name="Ink Tertiary" variable="--color-ink-tertiary" hex="bg-ink-tertiary" />
          <ColorSwatch name="Line" variable="--color-line" hex="bg-line" border />
          <ColorSwatch name="Accent (Terracotta)" variable="--color-accent" hex="bg-accent" />
          <ColorSwatch name="Accent Soft" variable="--color-accent-soft" hex="bg-accent-soft" border />
        </div>
      </section>

      <section>
        <h2 className="text-heading mb-8 border-b border-line pb-4 flex items-center gap-2">
          <span>Ì</span> Typography
        </h2>
        <div className="space-y-12">
          <TypeSpec name="Display XL" font="PP Editorial / Newsreader" size="96px / 100px" track="-0.03em" sample="ÀSÌKÒ" className="text-display-xl" />
          <TypeSpec name="Display LG" font="PP Editorial / Newsreader" size="64px / 68px" track="-0.03em" sample="Drop 03 — Harmattan" className="text-display-lg" />
          <TypeSpec name="Display MD" font="PP Editorial / Newsreader" size="40px / 44px" track="-0.03em" sample="Harmattan Coat" className="text-display-md" />
          <TypeSpec name="Heading" font="PP Editorial / Newsreader" size="24px / 32px" track="-0.03em" sample="Made in Lagos." className="text-heading" />
          <TypeSpec name="Body LG" font="Söhne / Inter Tight" size="17px / 28px" track="-0.005em" sample="ÀSÌKÒ is Yoruba for time. Not the time you keep, but the time that arrives. The right moment for the right thing." className="text-body-lg" />
          <TypeSpec name="Body" font="Söhne / Inter Tight" size="15px / 24px" track="-0.005em" sample="Cut from a heavyweight wool melton, lined in cupro. Oversized through the shoulder." className="text-body" />
          <TypeSpec name="Caption" font="Söhne / Inter Tight" size="13px / 18px" track="Normal" sample="Held in 14 carts right now" className="text-caption" />
          <TypeSpec name="Caption Caps" font="Söhne / Inter Tight" size="13px / 18px" track="0.08em" sample="DROP 03 / OUTERWEAR" className="text-caption-caps" />
          <TypeSpec name="Mono" font="JetBrains Mono" size="12px / 16px" track="0" sample="04 : 17 : 23 : 41  |  MMV.III.04" className="text-mono" />
        </div>
      </section>

      <section>
        <h2 className="text-heading mb-8 border-b border-line pb-4 flex items-center gap-2">
          <span>Ò</span> Components
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="space-y-8">
            <h3 className="text-body-lg text-ink-secondary">Buttons & Inputs</h3>
            <div className="space-y-4">
              <button className="w-full bg-ink-primary text-bg-base py-4 rounded-none hover:bg-ink-secondary transition-colors text-body">
                Add to bag
              </button>
              <button className="w-full border border-line text-ink-primary py-4 rounded-none hover:bg-bg-raised transition-colors text-body">
                Secondary Action
              </button>
              <div className="flex gap-2">
                {["XS", "S", "M", "L", "XL"].map((size, i) => (
                  <button 
                    key={size} 
                    className={`flex-1 py-3 text-caption border transition-colors ${
                      i === 2 ? "bg-ink-primary text-bg-base border-ink-primary" : "border-line text-ink-secondary hover:border-ink-primary"
                    } rounded-sm`} // 4px radius for inputs/cards
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <h3 className="text-body-lg text-ink-secondary">Time Elements</h3>
            <div className="bg-bg-raised p-8 border border-line rounded-sm space-y-6">
              <div>
                <p className="text-caption text-ink-tertiary mb-1">Drop Countdown</p>
                <div className="text-display-md text-accent tracking-tight flex items-baseline gap-2">
                  <span className="text-mono">14 : 03 : 22 : 59</span>
                </div>
              </div>
              
              <div>
                <p className="text-caption text-ink-tertiary mb-1">Product Timestamp</p>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-bg-sunken border border-line rounded-sm">
                  <span className="text-mono text-ink-secondary">Dropped MMV.III.04</span>
                </div>
              </div>

              <div>
                <p className="text-caption text-ink-tertiary mb-1">Cart Hold Timer</p>
                <p className="text-caption">
                  In your bag for <span className="text-accent">2h 34m</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-heading mb-8 border-b border-line pb-4 flex items-center gap-2">
          <span>À</span> Product Grid Preview
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}

function ColorSwatch({ name, variable, hex, border }: { name: string, variable: string, hex: string, border?: boolean }) {
  return (
    <div className="space-y-3">
      <div className={`aspect-video w-full ${hex} ${border ? 'border border-line' : ''} rounded-sm flex items-end p-3`}>
      </div>
      <div>
        <p className="text-body font-medium">{name}</p>
        <p className="text-caption text-ink-tertiary">{variable}</p>
      </div>
    </div>
  );
}

function TypeSpec({ name, font, size, track, sample, className }: { name: string, font: string, size: string, track: string, sample: string, className: string }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-4 items-baseline border-b border-line pb-8 last:border-0">
      <div className="text-caption text-ink-secondary space-y-1">
        <p className="text-ink-primary font-medium">{name}</p>
        <p>{font}</p>
        <p>{size} • {track}</p>
      </div>
      <div className={`${className} truncate overflow-visible`}>
        {sample}
      </div>
    </div>
  );
}
