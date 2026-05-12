"use client";

import { motion } from "framer-motion";

export function LoadingTicking() {
  return (
    <div className="fixed inset-0 bg-bg-base z-[100] flex flex-col items-center justify-center gap-8">
      <div className="relative text-display-md flex gap-2">
        <span>À</span>
        <motion.span
          animate={{ opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 1, times: [0, 0.5, 1] }}
          className="text-accent"
        >
          S
        </motion.span>
        <span>Ì</span>
        <motion.span
          animate={{ opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 1, delay: 0.2, times: [0, 0.5, 1] }}
          className="text-accent"
        >
          K
        </motion.span>
        <span>Ò</span>
      </div>
      <div className="w-24 h-[1px] bg-line relative overflow-hidden">
        <motion.div
          animate={{ x: ["-100%", "100%"] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          className="absolute inset-0 bg-ink-primary"
        />
      </div>
    </div>
  );
}
