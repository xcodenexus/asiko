"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <div className="bg-bg-base">
      {/* Hero */}
      <section className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.pexels.com/photos/31696435/pexels-photo-31696435.jpeg?auto=compress&cs=tinysrgb&w=2000"
          alt="ÀSÌKÒ Atelier — Lagos"
          fill
          priority
          className="object-cover contrast-[1.05] brightness-[0.75]"
        />
        <div className="absolute inset-0 bg-ink-primary/10" />
        <h1 className="relative z-10 text-display-xl text-white">ÀSÌKÒ</h1>
      </section>

      {/* Philosophy */}
      <section className="max-w-screen-md mx-auto px-6 py-32 md:py-48 space-y-16">
        <div className="space-y-8">
          <h2 className="text-caption-caps text-ink-tertiary tracking-[0.2em] uppercase">Philosophy</h2>
          <p className="text-display-md text-ink-primary italic">
            "Time is not a line, but a series of moments that choose us."
          </p>
        </div>

        <div className="space-y-12 text-body-lg text-ink-secondary leading-relaxed">
          <p>
            ÀSÌKÒ is Yoruba for time. Not the chronometric time of clocks and deadlines, but the qualitative time of the moment. The right time for the right thing to occur.
          </p>
          <p>
            In a world of fast-fashion cycles and endless restocks, we choose to stop. We believe that garments should have a beginning and an end. When a drop is gone, it becomes a part of your personal history, not a SKU in our warehouse.
          </p>
          <p>
            Our pieces are designed for longevity, but their availability is ephemeral. This tension defines everything we create.
          </p>
        </div>
      </section>

      {/* Made in Lagos Section */}
      <section className="bg-bg-sunken border-y border-line py-32 md:py-48">
        <div className="max-w-screen-2xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="order-2 md:order-1 space-y-12">
            <h2 className="text-display-md">Made in Lagos.</h2>
            <p className="text-body-lg text-ink-secondary leading-relaxed">
              Every ÀSÌKÒ garment is born in our Lagos studio. We work with local artisans, weavers, and tailors to ensure that our footprint remains small and our impact remains deep.
            </p>
            <div className="grid grid-cols-2 gap-12 pt-8 border-t border-line">
              <div>
                <p className="text-caption text-ink-tertiary uppercase tracking-widest mb-2">Origin</p>
                <p className="text-body font-medium">Lagos, Nigeria</p>
              </div>
              <div>
                <p className="text-caption text-ink-tertiary uppercase tracking-widest mb-2">Method</p>
                <p className="text-body font-medium">Small-batch Production</p>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2 relative aspect-square bg-bg-base overflow-hidden rounded-sm">
            <Image
              src="https://images.pexels.com/photos/32069099/pexels-photo-32069099.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Tailoring craft in Lagos"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-32 md:py-48 text-center px-6">
        <h2 className="text-heading mb-8">Want to lean in?</h2>
        <a 
          href="mailto:contact@asiko.com" 
          className="text-display-md text-ink-primary underline underline-offset-[12px] hover:text-accent transition-colors"
        >
          contact@asiko.com
        </a>
      </section>
    </div>
  );
}
