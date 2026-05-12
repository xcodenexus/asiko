"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function ConfirmedPage() {
  const [orderNumber, setOrderNumber] = useState("AS-……");

  useEffect(() => {
    setOrderNumber("AS-" + Math.floor(100000 + Math.random() * 900000));
  }, []);

  return (
    <div className="max-w-screen-2xl mx-auto px-6 h-[80vh] flex flex-col items-center justify-center text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="space-y-8"
      >
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full border border-accent text-accent mb-8">
          <motion.svg 
            viewBox="0 0 24 24" 
            fill="none" 
            className="w-10 h-10"
            stroke="currentColor" 
            strokeWidth="2"
          >
            <motion.path 
              d="M20 6L9 17L4 12" 
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 0.5, ease: "easeInOut" }}
            />
          </motion.svg>
        </div>

        <h1 className="text-display-lg">Your àsìkò has arrived.</h1>
        
        <div className="space-y-4">
          <p className="text-body-lg text-ink-secondary">
            Order confirmed. We'll be in touch when it ships.
          </p>
          <p className="text-mono text-ink-tertiary">
            Order Reference: {orderNumber}
          </p>
        </div>

        <div className="pt-12">
          <Link 
            href="/shop"
            className="inline-block border border-ink-primary px-12 py-4 text-body hover:bg-ink-primary hover:text-bg-base transition-all"
          >
            Continue Shopping
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
