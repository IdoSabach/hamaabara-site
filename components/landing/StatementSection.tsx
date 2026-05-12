"use client";

import { motion, useInView } from "framer-motion";
import { useMemo, useRef } from "react";
import { BAR_NAME, SITE } from "@/lib/site";

const easeLuxe = [0.16, 1, 0.3, 1] as const;

export function StatementSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: "-18% 0px", amount: 0.28 });

  const nameChars = useMemo(() => Array.from(BAR_NAME), []);

  return (
    <section
      ref={ref}
      className="relative z-30 px-4 pb-24 pt-8 sm:px-8 sm:pb-28 sm:pt-12 md:px-12 md:pb-32 md:pt-16"
    >
      <div className="relative mx-auto max-w-5xl text-center">
        <h1 className="font-display text-[clamp(3rem,11.5vw,6.75rem)] font-light leading-[0.95] text-balance">
          <span className="sr-only">{BAR_NAME}</span>
          <span aria-hidden className="inline-flex flex-wrap justify-center gap-y-1">
            {nameChars.map((ch, i) => (
              <motion.span
                key={`${i}-${ch}`}
                className={`inline-block text-gold-luxury ${i > 0 ? "ms-[0.12em]" : ""}`}
                style={{ textShadow: "0 0 80px rgba(212,175,55,0.12)" }}
                initial={{ opacity: 0, y: 48, filter: "blur(14px)" }}
                animate={
                  inView
                    ? { opacity: 1, y: 0, filter: "blur(0px)" }
                    : { opacity: 0, y: 36, filter: "blur(12px)" }
                }
                transition={{
                  duration: 1.18,
                  delay: i * 0.055,
                  ease: easeLuxe,
                }}
              >
                {ch}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 32, filter: "blur(12px)" }}
          animate={
            inView
              ? { opacity: 1, y: 0, filter: "blur(0px)" }
              : { opacity: 0, y: 24, filter: "blur(10px)" }
          }
          transition={{
            duration: 1.25,
            delay: 0.42,
            ease: easeLuxe,
          }}
          className="relative z-20 mx-auto mt-10 max-w-2xl border-t border-gold/20 pt-10"
        >
          <p className="text-pure/68 font-sans text-lg font-light leading-relaxed tracking-wide sm:text-xl md:text-2xl">
            {SITE.tagline}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
