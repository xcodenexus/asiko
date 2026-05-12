"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

// Lookbook images — ALL unique, none overlap with products, hero, about or manifesto.
// Hero    : 30075301  ← NOT used here
// Manifesto: 31833328 ← NOT used here
// About 1 : 31696435 ← NOT used here
// About 2 : 32069099 ← NOT used here
// Products: 33670126, 34362606, 34122193, 31848944, 6192582, 
//           35013626, 25384332, 17930310, 31856862, 17994477,
//           32801607, 36838303 ← NONE used here
// Current Lookbook IDs: 33670127, 33572855, 33458237, 33516897

export default function LookbookPage() {
  return (
    <div className="bg-bg-base overflow-hidden">
      {/* Intro */}
      <section className="h-[70vh] flex flex-col items-center justify-center text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-display-lg mb-4"
        >
          Lookbook 03
        </motion.h1>
        <p className="text-caption-caps tracking-[0.3em] text-ink-tertiary uppercase">
          Harmattan — MMV.III.04
        </p>
      </section>

      {/* Spreads */}
      <div className="space-y-40 md:space-y-60 pb-60">
      {/* Spread 1 — Full bleed, woman in flowing native wear */}
        <FullBleedSpread
          src="https://images.pexels.com/photos/33670127/pexels-photo-33670127.jpeg?auto=compress&cs=tinysrgb&w=2000"
          caption="She moves through the city like the harmattan moves through the compound — unhurried, impossible to ignore."
        />

        {/* Spread 2 — Double panel editorial */}
        <DoubleSpread
          srcLeft="https://images.pexels.com/photos/33572855/pexels-photo-33572855.jpeg?auto=compress&cs=tinysrgb&w=1200"
          srcRight="https://images.pexels.com/photos/33458237/pexels-photo-33458237.jpeg?auto=compress&cs=tinysrgb&w=1200"
          text="The collection does not ask for attention. It waits for it. Every piece is built for the long pause between arrivals."
        />

        <TextSpread
          title="The Lagos Atelier"
          body="Every piece is cut and sewn in our Lagos studio. We don't believe in mass production. We believe in the àsìkò — the right moment for a garment to come to life."
        />

        {/* Spread 3 — Full bleed, men in Agbada at golden hour */}
        <FullBleedSpread
          src="https://images.pexels.com/photos/31810001/pexels-photo-31810001.jpeg?auto=compress&cs=tinysrgb&w=1200"
          caption="Weight where it matters. Restraint where it doesn't."
        />

        <QuoteSpread quote="Time is not the distance between events, but the medium in which we arrive." />
      </div>
    </div>
  );
}

function FullBleedSpread({ src, caption }: { src: string; caption: string }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section ref={containerRef} className="relative h-[120vh] w-full overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 h-[140%] -top-[20%]">
        <Image src={src} alt="Lookbook Spread" fill priority className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-ink-primary/20" />
      <div className="absolute bottom-12 left-12 md:left-24 text-white max-w-sm">
        <p className="text-body-lg italic leading-relaxed">{caption}</p>
      </div>
    </section>
  );
}

function DoubleSpread({
  srcLeft,
  srcRight,
  text,
}: {
  srcLeft: string;
  srcRight: string;
  text: string;
}) {
  return (
    <section className="max-w-screen-2xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
      <div className="md:col-span-5 aspect-[3/4] relative bg-bg-sunken rounded-sm overflow-hidden">
        <Image src={srcLeft} alt="Lookbook View" fill className="object-cover" />
      </div>
      <div className="md:col-span-2 text-center py-12">
        <p className="text-body italic text-ink-secondary leading-loose">{text}</p>
      </div>
      <div className="md:col-span-5 aspect-[3/4] relative bg-bg-sunken rounded-sm overflow-hidden md:mt-32">
        <Image src={srcRight} alt="Lookbook View" fill className="object-cover" />
      </div>
    </section>
  );
}

function TextSpread({ title, body }: { title: string; body: string }) {
  return (
    <section className="max-w-screen-md mx-auto px-6 text-center space-y-12">
      <h2 className="text-display-md">{title}</h2>
      <p className="text-body-lg text-ink-secondary leading-relaxed italic">{body}</p>
    </section>
  );
}

function QuoteSpread({ quote }: { quote: string }) {
  return (
    <section className="h-[60vh] flex items-center justify-center bg-bg-sunken border-y border-line">
      <div className="max-w-screen-md mx-auto px-6 text-center">
        <p className="text-heading md:text-display-md text-ink-primary italic leading-tight">
          &ldquo;{quote}&rdquo;
        </p>
      </div>
    </section>
  );
}
