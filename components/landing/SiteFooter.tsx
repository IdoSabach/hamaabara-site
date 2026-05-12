"use client";

import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { SITE } from "@/lib/site";

const easeLuxe = [0.16, 1, 0.3, 1] as const;

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function SiteFooter() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-12% 0px", amount: 0.2 });

  return (
    <footer
      ref={ref}
      className="relative border-t border-gold/12 px-4 pb-24 pt-20 sm:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 36, filter: "blur(10px)" }}
        animate={
          inView
            ? { opacity: 1, y: 0, filter: "blur(0px)" }
            : { opacity: 0, y: 28, filter: "blur(8px)" }
        }
        transition={{ duration: 1.2, ease: easeLuxe }}
        className="mx-auto max-w-3xl text-center"
      >
        <p className="font-display text-xs font-medium tracking-[0.35em] text-gold/70">
          שעות
        </p>
        <p className="mt-4 font-sans text-xl font-light text-pure sm:text-2xl">
          פתוחים מהשעה {SITE.openFrom}{" "}
          <span className="text-pure/55">עד אחרון הלקוחות</span>
        </p>

        <div className="mt-12 flex flex-col items-stretch gap-4 sm:flex-row sm:justify-center sm:gap-6">
          <motion.a
            href={SITE.wazeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative rounded-sm bg-gradient-to-l from-[#5c4810] via-gold to-[#f0e0b8] px-10 py-3.5 text-center text-sm font-semibold tracking-wide text-void sm:min-w-[220px]"
            animate={{
              boxShadow: [
                "0 0 0 0 rgba(212,175,55,0.28)",
                "0 0 40px 4px rgba(212,175,55,0.42)",
                "0 0 0 0 rgba(212,175,55,0.28)",
              ],
            }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            נווטו אלינו ב-Waze
          </motion.a>

          <motion.a
            href={SITE.reservationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-menu-cta rounded-sm px-10 py-3.5 text-center text-sm font-semibold tracking-wide text-gold transition-colors hover:border-gold/80 sm:min-w-[220px]"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            הזמנת מקום
          </motion.a>
        </div>

        <Link
          href={SITE.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-14 inline-flex items-center gap-2 text-gold transition-colors hover:text-gold-bright"
          aria-label="אינסטגרם"
        >
          <InstagramIcon className="h-6 w-6" />
          <span className="text-sm text-pure/60">עקבו אחרינו</span>
        </Link>
      </motion.div>
    </footer>
  );
}
