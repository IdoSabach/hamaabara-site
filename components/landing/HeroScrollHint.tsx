"use client";

import { motion, useScroll, useTransform } from "framer-motion";

type HeroScrollHintProps = {
  /** כשמוצג בתוך שכבת המסע — האב מנהל opacity ומיקום */
  embedded?: boolean;
};

export function HeroScrollHint({ embedded = false }: HeroScrollHintProps) {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 100], [1, 0]);
  const y = useTransform(scrollY, [0, 100], [0, 12]);

  const outerClass = embedded
    ? "flex flex-col items-center gap-2 text-gold"
    : "pointer-events-none fixed bottom-8 inset-x-0 z-[9970] flex flex-col items-center gap-2 text-gold";

  return (
    <motion.div
      className={outerClass}
      style={embedded ? undefined : { opacity, y }}
      initial={false}
    >
      <motion.span
        aria-hidden
        className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-black/50 backdrop-blur-sm"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.55 }}
      >
        <motion.span
          className="flex h-full w-full items-center justify-center"
          animate={{ y: [0, 6, 0] }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4 text-gold-bright"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </motion.span>
      </motion.span>
      <motion.span
        className="text-xs font-medium text-gold/85 sm:text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.65, duration: 0.45 }}
      >
        גללו למסע
      </motion.span>
    </motion.div>
  );
}
