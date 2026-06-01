"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue, AnimatePresence } from "framer-motion";

export function CustomCursor() {
  const [cursorState, setCursorState] = useState<"default" | "hover" | "view">("default");
  const [cursorText, setCursorText] = useState("");

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 30, stiffness: 300 };
  const springX = useSpring(cursorX, springConfig);
  const springY = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const hoverable = target.closest("a, button, [data-cursor]");

      if (hoverable) {
        const customType = hoverable.getAttribute("data-cursor");
        if (customType === "VIEW") {
          setCursorState("view");
          setCursorText("VIEW");
        } else {
          setCursorState("hover");
          setCursorText("");
        }
      } else {
        setCursorState("default");
        setCursorText("");
      }
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleHover);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleHover);
    };
  }, [cursorX, cursorY]);

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9999] hidden md:flex items-center justify-center rounded-full mix-blend-difference"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        width: cursorState === "view" ? 80 : cursorState === "hover" ? 40 : 12,
        height: cursorState === "view" ? 80 : cursorState === "hover" ? 40 : 12,
        backgroundColor: cursorState === "default" ? "white" : "white",
      }}
    >
      <AnimatePresence mode="wait">
        {cursorState === "view" && (
          <motion.span
            key="view-text"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="text-[10px] font-bold tracking-widest text-black"
          >
            {cursorText}
          </motion.span>
        )}
      </AnimatePresence>

      {cursorState === "default" && (
        <div className="w-1 h-1 bg-black rounded-full" />
      )}
    </motion.div>
  );
}
