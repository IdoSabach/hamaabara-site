"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FOOD_GALLERY_IMAGES } from "@/lib/site";
import { LuxuryPhoto } from "./LuxuryPhoto";

const easeLuxe = [0.16, 1, 0.3, 1] as const;

export function FoodGallerySection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px", amount: 0.15 });

  if (FOOD_GALLERY_IMAGES.length === 0) return null;

  return (
    <section
      ref={ref}
      className="relative px-4 pb-16 pt-8 sm:px-8 md:pb-24 md:pt-12"
      aria-label="גלריית אוכל"
    >
      <div className="mx-auto max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          animate={
            inView
              ? { opacity: 1, y: 0, filter: "blur(0px)" }
              : { opacity: 0, y: 16, filter: "blur(8px)" }
          }
          transition={{ duration: 1, ease: easeLuxe }}
          className="font-display mb-8 text-right text-[11px] font-medium tracking-[0.38em] text-gold/70"
        >
          מהמטבח
        </motion.p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FOOD_GALLERY_IMAGES.map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, y: 32, filter: "blur(12px)" }}
              animate={
                inView
                  ? { opacity: 1, y: 0, filter: "blur(0px)" }
                  : { opacity: 0, y: 24, filter: "blur(10px)" }
              }
              transition={{
                duration: 1.05,
                delay: i * 0.08,
                ease: easeLuxe,
              }}
              className="min-h-0"
            >
              <LuxuryPhoto
                foodGallery
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="min-h-[220px] sm:min-h-[240px]"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
