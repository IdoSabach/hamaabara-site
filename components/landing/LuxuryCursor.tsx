"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export function LuxuryCursor() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const x1 = useSpring(x, { stiffness: 400, damping: 36, mass: 0.14 });
  const y1 = useSpring(y, { stiffness: 400, damping: 36, mass: 0.14 });
  const x2 = useSpring(x, { stiffness: 220, damping: 40, mass: 0.2 });
  const y2 = useSpring(y, { stiffness: 220, damping: 40, mass: 0.2 });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    if (!mq.matches) return;
    document.documentElement.dataset.luxuryCursor = "on";

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => {
      window.removeEventListener("mousemove", move);
      delete document.documentElement.dataset.luxuryCursor;
    };
  }, [x, y]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[280] [@media(pointer:coarse)]:hidden"
      aria-hidden
    >
      <motion.span
        className="fixed top-0 left-0 h-2 w-2 rounded-full bg-gold shadow-[0_0_20px_rgba(212,175,55,0.95)]"
        style={{ x: x2, y: y2, translateX: "-50%", translateY: "-50%" }}
      />
      <motion.span
        className="fixed top-0 left-0 h-5 w-5 rounded-full border border-gold/60 shadow-[0_0_32px_rgba(212,175,55,0.45)]"
        style={{ x: x1, y: y1, translateX: "-50%", translateY: "-50%" }}
      />
      <motion.span
        className="fixed top-0 left-0 h-7 w-7 rounded-full border border-gold/25"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
      />
    </div>
  );
}
