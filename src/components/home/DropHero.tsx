"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export function DropHero() {
  const [timeLeft, setTimeLeft] = useState({
    days: 14,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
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
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      {/* Background Image with Grain Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.pexels.com/photos/30075301/pexels-photo-30075301.jpeg?auto=compress&cs=tinysrgb&w=2000"
          alt="Drop 03 Editorial — The Arrival"
          fill
          priority
          className="object-cover desaturate-[0.1] contrast-[1.1] brightness-[0.8]"
        />
        <div className="absolute inset-0 bg-ink-primary/20 mix-blend-multiply" />
        {/* Grain overlay placeholder (CSS) */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 flex flex-col items-center text-center text-white">
        <h1 className="text-display-xl drop-shadow-sm mb-4">ÀSÌKÒ</h1>
        <p className="text-caption-caps tracking-[0.2em] mb-12">Drop 03 — Harmattan</p>
        
        {/* Countdown */}
        <div className="flex gap-8 md:gap-12 text-display-md md:text-display-lg font-mono">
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
