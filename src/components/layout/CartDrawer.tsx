"use client";

import { useCartStore } from "@/lib/cart-store";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function CartDrawer() {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem } = useCartStore();
  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  // Global timer for the "In your bag for..." logic
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    if (now === null) {
      const timer = setTimeout(() => setNow(Date.now()), 0);
      return () => clearTimeout(timer);
    }
  }, [now]);

  useEffect(() => {
    if (isOpen) {
      const interval = setInterval(() => setNow(Date.now()), 60000); // Update every minute
      return () => clearInterval(interval);
    }
  }, [isOpen]);

  const formatTimeHeld = (addedAt: number) => {
    if (!now) return "0h 0m";
    const diffMs = now - addedAt;
    const diffMins = Math.floor(diffMs / 60000);
    const h = Math.floor(diffMins / 60);
    const m = diffMins % 60;
    return `${h}h ${m}m`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-ink-primary/30 backdrop-blur-sm z-[60]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-screen w-full md:w-[480px] bg-bg-raised z-[70] flex flex-col border-l border-line shadow-2xl"
          >
            {/* Header */}
            <div className="flex justify-between items-center px-8 h-20 border-b border-line">
              <h2 className="text-heading flex items-center gap-3">
                <ShoppingBag className="w-5 h-5" /> Your Bag
              </h2>
              <button onClick={() => setIsOpen(false)} className="hover:opacity-50 transition-opacity">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-8 space-y-8">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                  <p className="text-body text-ink-tertiary italic">Your bag is currently empty.</p>
                  <button 
                    onClick={() => setIsOpen(false)}
                    className="text-body underline underline-offset-4"
                  >
                    Continue shopping
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={`${item.id}-${item.selectedSize}`} className="flex gap-6">
                    <div className="relative w-24 aspect-square bg-bg-sunken flex-shrink-0">
                      <Image
                        src={item.images[0]}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex justify-between items-start">
                        <h3 className="text-body font-medium">{item.name}</h3>
                        <p className="text-body">${item.price}</p>
                      </div>
                      <p className="text-caption text-ink-tertiary">Size: {item.selectedSize}</p>
                      <p className="text-caption text-ink-tertiary">
                        In your bag for <span className="text-accent">{formatTimeHeld(item.addedAt)}</span>
                      </p>
                      
                      <div className="flex justify-between items-center pt-4">
                        <div className="flex items-center border border-line rounded-none">
                          <button 
                            onClick={() => updateQuantity(item.id, item.selectedSize, Math.max(1, item.quantity - 1))}
                            className="px-2 py-1 hover:bg-bg-sunken transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-4 text-mono text-xs">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)}
                            className="px-2 py-1 hover:bg-bg-sunken transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button 
                          onClick={() => removeItem(item.id, item.selectedSize)}
                          className="text-caption text-ink-tertiary hover:text-ink-primary underline underline-offset-2"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-8 border-t border-line space-y-6">
                <div className="flex justify-between items-center">
                  <p className="text-body">Subtotal</p>
                  <p className="text-heading">${subtotal}</p>
                </div>
                <div className="space-y-4">
                  <h3 className="text-heading text-center italic">Your àsìkò is now</h3>
                  <Link 
                    href="/checkout"
                    onClick={() => setIsOpen(false)}
                    className="block w-full bg-ink-primary text-bg-base text-center py-5 text-body uppercase tracking-widest hover:bg-ink-secondary transition-colors"
                  >
                    Secure Checkout
                  </Link>
                </div>
                <p className="text-caption text-ink-tertiary text-center">
                  Shipping and taxes calculated at checkout.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
