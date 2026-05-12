"use client";

import Image from "next/image";
import { products } from "@/lib/products";

export default function AccountPage() {
  const purchaseHistory = [
    {
      drop: "Drop 02 — Lagos Dusk",
      date: "Oct 12, 2024",
      items: [products[0], products[4]],
      total: 287
    },
    {
      drop: "Drop 01 — The First Light",
      date: "June 04, 2024",
      items: [products[9]],
      total: 48
    }
  ];

  return (
    <div className="max-w-screen-2xl mx-auto px-6 py-20 min-h-screen">
      <header className="mb-20">
        <h1 className="text-display-lg mb-4">Your Timeline</h1>
        <p className="text-body-lg text-ink-secondary italic">A history of your moments with us.</p>
      </header>

      <div className="relative max-w-4xl mx-auto pb-40">
        {/* Timeline Line */}
        <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[1px] bg-line hidden md:block" />

        <div className="space-y-24">
          {purchaseHistory.map((order, idx) => (
            <div key={idx} className="relative flex flex-col md:flex-row gap-12 items-start">
              {/* timeline dot */}
              <div className="absolute left-0 md:left-1/2 -translate-x-1/2 w-3 h-3 bg-accent rounded-full hidden md:block" />
              
              <div className={`flex-1 w-full md:w-1/2 ${idx % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16 md:order-2'}`}>
                <p className="text-caption-caps text-ink-tertiary mb-2">{order.date}</p>
                <h2 className="text-heading mb-6">{order.drop}</h2>
                
                <div className={`space-y-6 ${idx % 2 === 0 ? 'md:flex md:flex-col md:items-end' : ''}`}>
                  {order.items.map((item, i) => (
                    <div key={i} className="flex gap-6 items-center">
                      <div className="relative w-16 h-16 bg-bg-sunken flex-shrink-0">
                        <Image src={item.images[0]} alt={item.name} fill className="object-cover" />
                      </div>
                      <div className="text-left">
                        <p className="text-body font-medium">{item.name}</p>
                        <p className="text-caption text-ink-tertiary">${item.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`flex-1 hidden md:block ${idx % 2 === 0 ? 'md:order-2' : ''}`} />
            </div>
          ))}

          {/* Empty state / Future placeholder */}
          <div className="relative flex flex-col md:flex-row gap-12 items-start opacity-30">
            <div className="absolute left-0 md:left-1/2 -translate-x-1/2 w-3 h-3 border border-ink-tertiary rounded-full hidden md:block" />
            <div className="md:pr-16 md:text-right flex-1">
              <p className="text-caption-caps text-ink-tertiary mb-2">Future</p>
              <h2 className="text-heading">The next àsìkò awaits.</h2>
            </div>
            <div className="flex-1 hidden md:block" />
          </div>
        </div>
      </div>
    </div>
  );
}
