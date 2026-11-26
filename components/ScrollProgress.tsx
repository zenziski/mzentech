"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 32,
    mass: 0.22,
  });
  const [percent, setPercent] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setPercent(Math.round(value * 100));
  });

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed left-0 right-0 top-0 z-50 h-px origin-left bg-signal"
        style={{ scaleX }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 2xl:flex"
      >
        <span className="eyebrow text-bone/35">{String(percent).padStart(3, "0")}%</span>
        <div className="relative h-28 w-px bg-bone/15">
          <div
            className="absolute left-0 top-0 w-px bg-signal transition-[height] duration-150"
            style={{ height: `${percent}%` }}
          />
        </div>
        <span className="rotate-90 whitespace-nowrap text-[8px] uppercase tracking-[0.22em] text-bone/30" style={{ transformOrigin: "right center" }}>
          scroll
        </span>
      </div>
    </>
  );
}
