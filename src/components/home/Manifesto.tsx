"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";

export function Manifesto() {
  const containerRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image Reveal
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { clipPath: "inset(100% 0% 0% 0%)", scale: 1.2 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            duration: 1.5,
            ease: "power4.inOut",
            scrollTrigger: {
              trigger: imageRef.current,
              start: "top 90%",
            },
          }
        );
      }

      // Text Stagger
      if (textRef.current) {
        const children = textRef.current.children;
        gsap.from(children, {
          y: 30,
          opacity: 0,
          stagger: 0.2,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 80%",
          },
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-32 md:py-48 bg-bg-sunken border-y border-line overflow-hidden">
      <div className="max-w-screen-2xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        {/* Left: Image */}
        <div
          ref={imageRef}
          className="relative aspect-[3/4] w-full bg-bg-base overflow-hidden rounded-sm will-change-transform"
        >
          <Image
            src="https://images.pexels.com/photos/31833328/pexels-photo-31833328.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="ÀSÌKÒ Manifesto — Heritage in Motion"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Right: Text */}
        <div ref={textRef} className="max-w-xl">
          <h2 className="text-caption-caps text-ink-tertiary mb-12 tracking-[0.3em]">The Thesis</h2>
          <div className="space-y-8 text-display-md text-ink-primary leading-tight italic">
            <p>
              ÀSÌKÒ is Yoruba for time. Not the time you keep, but the time that arrives.
            </p>
            <p>
              The right moment for the right thing.
            </p>
          </div>
          <div className="mt-12 space-y-6 text-body-lg text-ink-secondary leading-relaxed">
            <p>
              We don&apos;t restock. When a drop ends, it ends. What you carry from us is yours alone, marked by when you found it.
            </p>
            <p className="pt-8 border-t border-line font-medium text-ink-primary">
              Made in Lagos. <br />
              Made when it&apos;s time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
