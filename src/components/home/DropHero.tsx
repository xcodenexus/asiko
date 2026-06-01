"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";

export function DropHero() {
  const containerRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const [timeLeft, setTimeLeft] = useState({
    days: 14,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // GSAP Animations
    const ctx = gsap.context(() => {
      // Entrance Animation
      const tl = gsap.timeline({ defaults: { ease: "power4.out", duration: 1.5 } });

      tl.from(imageRef.current, {
        scale: 1.2,
        duration: 2,
      }, 0);

      tl.from(".hero-content > *", {
        y: 40,
        opacity: 0,
        stagger: 0.15,
      }, 0.5);

      // Mouse Parallax
      const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e;
        const xPos = (clientX / window.innerWidth - 0.5) * 40;
        const yPos = (clientY / window.innerHeight - 0.5) * 40;

        gsap.to(imageRef.current, {
          x: xPos,
          y: yPos,
          duration: 1,
          ease: "power2.out",
        });
      };

      window.addEventListener("mousemove", handleMouseMove);
      return () => window.removeEventListener("mousemove", handleMouseMove);
    }, containerRef);

    // Countdown Logic
    const target = Date.now() + 14 * 24 * 60 * 60 * 1000;

    const updateCountdown = () => {
      const diff = Math.max(0, target - Date.now());
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);

    return () => {
      clearInterval(timer);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background Image with Grain Overlay */}
      <div ref={imageRef} className="absolute inset-0 z-0 scale-110">
        <Image
          src="https://images.pexels.com/photos/30075301/pexels-photo-30075301.jpeg?auto=compress&cs=tinysrgb&w=2000"
          alt="Drop 03 Editorial — The Arrival"
          fill
          priority
          sizes="100vw"
          className="object-cover desaturate-[0.1] contrast-[1.1] brightness-[0.8]"
        />
        <div className="absolute inset-0 bg-ink-primary/20 mix-blend-multiply" />
        {/* Grain overlay placeholder (CSS) */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </div>

      {/* Foreground Content */}
      <div
        ref={contentRef}
        className="hero-content relative z-10 flex flex-col items-center text-center text-white"
      >
        <h1 className="text-display-xl drop-shadow-sm mb-4">ÀSÌKÒ</h1>
        <p className="text-caption-caps tracking-[0.2em] mb-12">Drop 03 — Harmattan</p>
        
        {/* Countdown */}
        <div className="flex gap-8 md:gap-12 text-display-md md:text-display-lg font-mono mb-8">
          <TimeUnit value={timeLeft.days} label="days" />
          <span className="opacity-50">:</span>
          <TimeUnit value={timeLeft.hours} label="hours" />
          <span className="opacity-50">:</span>
          <TimeUnit value={timeLeft.minutes} label="minutes" />
          <span className="opacity-50">:</span>
          <TimeUnit value={timeLeft.seconds} label="seconds" />
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-4">
        <span className="text-caption-caps text-white/60">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/60 to-transparent" />
      </div>
    </section>
  );
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span>{value.toString().padStart(2, "0")}</span>
      <span className="text-caption-caps text-[10px] tracking-widest opacity-60 mt-2">{label}</span>
    </div>
  );
}
