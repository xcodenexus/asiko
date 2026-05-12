"use client";

import { useCartStore } from "@/lib/cart-store";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CheckoutPage() {
  const { items, clearCart } = useCartStore();
  const router = useRouter();
  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = 20;
  const total = subtotal + shipping;

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      clearCart();
      router.push("/checkout/confirmed");
    }, 1500);
  };

  if (items.length === 0) {
    return (
      <div className="max-w-screen-2xl mx-auto px-6 py-40 text-center">
        <h1 className="text-display-md mb-8">Your bag is empty.</h1>
        <button onClick={() => router.push("/shop")} className="text-body underline underline-offset-4">
          Return to shop
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-screen-2xl mx-auto px-6 py-20">
      <div className="flex flex-col lg:flex-row gap-20">
        
        {/* Left: Form (60%) */}
        <div className="lg:w-[60%] space-y-16">
          <h1 className="text-display-lg">Checkout</h1>
          
          <form onSubmit={handleSubmit} className="space-y-16">
            {/* Step 1: Contact */}
            <section className="space-y-8">
              <h2 className="text-heading flex items-center gap-4">
                <span className="w-8 h-8 rounded-full border border-ink-primary flex items-center justify-center text-caption font-mono">01</span>
                Contact Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Email Address" type="email" required />
                <Input label="Phone Number" type="tel" required />
              </div>
            </section>

            {/* Step 2: Shipping */}
            <section className="space-y-8">
              <h2 className="text-heading flex items-center gap-4">
                <span className="w-8 h-8 rounded-full border border-ink-primary flex items-center justify-center text-caption font-mono">02</span>
                Shipping Address
              </h2>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input label="First Name" required />
                  <Input label="Last Name" required />
                </div>
                <Input label="Street Address" required />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Input label="City" required />
                  <Input label="State" required />
                  <Input label="ZIP / Postal Code" required />
                </div>
              </div>
            </section>

            {/* Step 3: Payment */}
            <section className="space-y-8">
              <h2 className="text-heading flex items-center gap-4">
                <span className="w-8 h-8 rounded-full border border-ink-primary flex items-center justify-center text-caption font-mono">03</span>
                Payment
              </h2>
              <div className="p-8 bg-bg-sunken border border-line rounded-sm space-y-6">
                <Input label="Card Number" placeholder="0000 0000 0000 0000" required />
                <div className="grid grid-cols-2 gap-6">
                  <Input label="Expiry Date" placeholder="MM/YY" required />
                  <Input label="CVC" placeholder="000" required />
                </div>
              </div>
            </section>

            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-ink-primary text-bg-base py-5 text-body uppercase tracking-widest hover:bg-ink-secondary transition-colors disabled:opacity-50"
            >
              {isSubmitting ? "Processing..." : "Confirm & Pay"}
            </button>
          </form>
        </div>

        {/* Right: Summary (40%) */}
        <div className="lg:w-[40%]">
          <div className="lg:sticky lg:top-32 bg-bg-sunken border border-line p-8 space-y-8">
            <h2 className="text-heading">Order Summary</h2>
            
            <div className="space-y-6">
              {items.map((item) => (
                <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4">
                  <div className="relative w-16 h-16 bg-bg-base flex-shrink-0">
                    <Image src={item.images[0]} alt={item.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1 text-body">
                    <p className="font-medium">{item.name}</p>
                    <p className="text-caption text-ink-tertiary">Size: {item.selectedSize} × {item.quantity}</p>
                  </div>
                  <p className="text-body">${item.price * item.quantity}</p>
                </div>
              ))}
            </div>

            <div className="space-y-4 pt-8 border-t border-line">
              <div className="flex justify-between text-body">
                <p>Subtotal</p>
                <p>${subtotal}</p>
              </div>
              <div className="flex justify-between text-body">
                <p>Shipping</p>
                <p>${shipping}</p>
              </div>
              <div className="flex justify-between text-heading pt-4 border-t border-line">
                <p>Total</p>
                <p>${total}</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

function Input({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-caption text-ink-tertiary uppercase tracking-widest">{label}</label>
      <input 
        className="w-full bg-transparent border-b border-line py-3 outline-none focus:border-ink-primary transition-colors text-body rounded-none"
        {...props}
      />
    </div>
  );
}
