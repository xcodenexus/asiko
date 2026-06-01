"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
  };

  return (
    <footer className="bg-bg-sunken border-t border-line mt-32">
      <div className="max-w-screen-2xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
          
          {/* Left Column */}
          <div className="flex flex-col gap-4">
            <h2 className="text-display-md leading-none">ÀSÌKÒ</h2>
            <p className="text-caption text-ink-tertiary">Made in Lagos.<br/>Made when it&apos;s time.</p>
          </div>

          {/* Middle Column */}
          <div className="flex flex-col gap-4">
            <h3 className="text-caption-caps text-ink-tertiary mb-2">Navigation</h3>
            <nav className="flex flex-col gap-3 text-body">
              <Link href="/shop" className="hover:text-ink-secondary w-fit transition-colors">Shop</Link>
              <Link href="/#drops" className="hover:text-ink-secondary w-fit transition-colors">Drops</Link>
              <Link href="/lookbook" className="hover:text-ink-secondary w-fit transition-colors">Lookbook</Link>
              <Link href="/about" className="hover:text-ink-secondary w-fit transition-colors">About</Link>
              <Link href="/contact" className="hover:text-ink-secondary w-fit transition-colors">Contact</Link>
            </nav>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-4">
            <h3 className="text-caption-caps text-ink-tertiary mb-2">Newsletter</h3>
            {subscribed ? (
              <p className="text-body-lg text-ink-primary">
                Told. We&apos;ll let you know when it&apos;s time.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-4">
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="Be told when it&apos;s time"
                    className="w-full bg-transparent border-b border-ink-primary py-3 pr-10 outline-none placeholder:text-ink-tertiary text-body rounded-none focus:border-accent transition-colors"
                  />
                  <button 
                    type="submit" 
                    className="absolute right-0 top-1/2 -translate-y-1/2 text-ink-primary hover:text-accent transition-colors p-2"
                  >
                    <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>

        <div className="mt-32 pt-8 border-t border-line flex flex-col md:flex-row justify-between items-center gap-4 text-caption text-ink-tertiary">
          <p>© {new Date().getFullYear()} ÀSÌKÒ. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/terms" className="hover:text-ink-primary transition-colors">Terms</Link>
            <Link href="/privacy" className="hover:text-ink-primary transition-colors">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
