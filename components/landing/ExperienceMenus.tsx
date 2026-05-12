"use client";

import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  DRINK_MENU_SECTIONS,
  FOOD_MENU_FOOTNOTE,
  FOOD_MENU_SECTIONS,
} from "@/lib/site";

type MenuKind = "bar" | "kitchen" | null;

const easeLuxe = [0.16, 1, 0.3, 1] as const;

function formatMenuPrice(price: string) {
  if (price.includes("/")) {
    return price
      .split("/")
      .map((p) => `₪${p.trim()}`)
      .join(" / ");
  }
  return `₪${price}`;
}

export function ExperienceMenus() {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState<MenuKind>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-14% 0px", amount: 0.2 });

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      queueMicrotask(() => closeRef.current?.focus());
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section
      ref={sectionRef}
      className="relative px-4 py-20 sm:px-8 md:py-28"
      aria-label="תפריטים"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 md:items-start md:gap-5 md:pr-4 md:pl-8">
        <motion.button
          type="button"
          whileHover={reduced ? {} : { y: -3 }}
          whileTap={reduced ? {} : { scale: 0.995 }}
          onClick={() => setOpen("bar")}
          initial={{ opacity: 0, y: 44, filter: "blur(14px)" }}
          animate={
            inView
              ? { opacity: 1, y: 0, filter: "blur(0px)" }
              : { opacity: 0, y: 36, filter: "blur(12px)" }
          }
          transition={{
            duration: 1.15,
            ease: easeLuxe,
          }}
          className="glass-menu-cta group relative z-10 min-h-[188px] rounded-sm px-8 py-12 text-right shadow-none transition-shadow duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:shadow-[0_0_64px_rgba(212,175,55,0.18)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold/55 md:min-h-[200px]"
        >
          <span className="font-display text-gold-metallic block text-3xl font-semibold tracking-wide sm:text-4xl md:text-5xl">
            הנבחרת של הבר
          </span>
          <span className="mt-4 block text-pure/82">
            משקאות, קוקטיילים ורוח המדבר
          </span>
          <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-gold">
            לפתיחה
            <span aria-hidden>◂</span>
          </span>
        </motion.button>

        <motion.button
          type="button"
          whileHover={reduced ? {} : { y: -3 }}
          whileTap={reduced ? {} : { scale: 0.995 }}
          onClick={() => setOpen("kitchen")}
          initial={{ opacity: 0, y: 44, filter: "blur(14px)" }}
          animate={
            inView
              ? { opacity: 1, y: 0, filter: "blur(0px)" }
              : { opacity: 0, y: 36, filter: "blur(12px)" }
          }
          transition={{
            duration: 1.15,
            delay: 0.14,
            ease: easeLuxe,
          }}
          className="glass-menu-cta group relative z-20 min-h-[188px] rounded-sm px-8 py-12 text-right shadow-none transition-shadow duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:shadow-[0_0_64px_rgba(212,175,55,0.18)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold/55 md:min-h-[200px]"
        >
          <span className="font-display text-gold-metallic block text-3xl font-semibold tracking-wide sm:text-4xl md:text-5xl">
            המטבח שלנו
          </span>
          <span className="mt-4 block text-pure/82">טעמים מהמכתש ומהמעברה</span>
          <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-gold">
            לפתיחה
            <span aria-hidden>◂</span>
          </span>
        </motion.button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            role="dialog"
            aria-modal="true"
            aria-labelledby="menu-overlay-title"
            className="fixed inset-0 z-[250] flex items-start justify-center overflow-y-auto bg-black/58 px-4 py-10 backdrop-blur-[56px] sm:py-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: easeLuxe }}
            onClick={() => setOpen(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: -40, filter: "blur(20px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: 28, filter: "blur(12px)" }}
              transition={{ duration: 0.72, ease: easeLuxe }}
              className="glass-smoked relative my-auto w-full max-w-2xl rounded-sm p-6 sm:p-10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-6 flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <h2
                  id="menu-overlay-title"
                  className="font-display text-gold-metallic text-2xl font-semibold tracking-wide sm:text-3xl"
                >
                  {open === "bar" ? "הנבחרת של הבר" : "המטבח שלנו"}
                </h2>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setOpen(null)}
                  className="shrink-0 rounded-full border border-gold/40 px-3 py-1.5 text-sm text-gold transition-colors hover:bg-white/5"
                >
                  סגירה
                </button>
              </div>

              {open === "bar" && (
                <MenuLines sections={DRINK_MENU_SECTIONS} reduced={!!reduced} />
              )}

              {open === "kitchen" && (
                <>
                  <MenuLines sections={FOOD_MENU_SECTIONS} reduced={!!reduced} />
                  <motion.p
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35, duration: 0.4 }}
                    className="mt-6 border-t border-white/10 pt-4 text-sm text-pure/50"
                  >
                    {FOOD_MENU_FOOTNOTE}
                  </motion.p>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function MenuLines({
  sections,
  reduced,
}: {
  sections: readonly { category: string; items: readonly { name: string; price: string }[] }[];
  reduced: boolean;
}) {
  const delayMap = useMemo(() => {
    const st = reduced ? 0 : 0.038;
    let n = 0;
    const m = new Map<string, number>();
    for (const sec of sections) {
      m.set(`h:${sec.category}`, n++ * st);
      sec.items.forEach((_, ii) => {
        m.set(`i:${sec.category}:${ii}`, n++ * st);
      });
    }
    return m;
  }, [sections, reduced]);

  return (
    <>
      {sections.map((section) => (
        <div key={section.category} className="mb-8 last:mb-0">
          <motion.h3
            initial={{ opacity: 0, y: -22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.58,
              delay: delayMap.get(`h:${section.category}`) ?? 0,
              ease: easeLuxe,
            }}
            className="border-b border-gold/30 pb-2 font-display text-sm font-semibold tracking-[0.2em] text-gold"
          >
            {section.category}
          </motion.h3>
          <ul className="mt-3 space-y-0">
            {section.items.map((item, i) => (
              <motion.li
                key={`${section.category}-${i}`}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.52,
                  delay: delayMap.get(`i:${section.category}:${i}`) ?? 0,
                  ease: easeLuxe,
                }}
                className="flex flex-col gap-1 border-b border-white/5 py-2.5 last:border-0 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <span className="text-pure/88">{item.name}</span>
                <span className="shrink-0 font-medium tabular-nums text-gold-metallic">
                  {formatMenuPrice(item.price)}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}
