"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { SWIPER_HERO_IMAGE } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

/** תמונת היילייט מעל התפריטים — איכות מקסימלית */
export function SwiperHeroSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8% 0px", amount: 0.12 });

  return (
    <section
      ref={ref}
      className="relative px-3 pb-8 pt-2 sm:px-6 sm:pb-10 md:px-10 md:pb-12"
      aria-label="תמונת המקום"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.75, ease }}
        className="luxury-photo-depth relative mx-auto aspect-[16/9] max-h-[min(52vh,520px)] w-full max-w-6xl overflow-hidden rounded-sm md:aspect-[2.2/1] md:max-h-[min(48vh,560px)]"
      >
        <Image
          src={SWIPER_HERO_IMAGE.src}
          alt={SWIPER_HERO_IMAGE.alt}
          fill
          quality={95}
          sizes="(max-width: 768px) 100vw, min(1200px, 92vw)"
          className="object-cover object-center"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/15"
          aria-hidden
        />
      </motion.div>
    </section>
  );
}
