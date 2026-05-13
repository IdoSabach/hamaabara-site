"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef } from "react";
import { BrandLogo } from "./BrandLogo";
import { ExperienceMenus } from "./ExperienceMenus";
import { Fireflies } from "./Fireflies";
import { FoodGallerySection } from "./FoodGallerySection";
import { HeroScrollHint } from "./HeroScrollHint";
import { HeroVideoPreload } from "./HeroVideoPreload";
import { HeroVideoSection } from "./HeroVideoSection";
import { JourneySmokeOverlay } from "./JourneySmokeOverlay";
import { LuxuryCursor } from "./LuxuryCursor";
import { LuxuryFilmLayer } from "./LuxuryFilmLayer";
import { LuxuryGradientBackdrop } from "./LuxuryGradientBackdrop";
import { SiteFooter } from "./SiteFooter";
import { StatementSection } from "./StatementSection";
import { SwiperHeroSection } from "./SwiperHeroSection";

export function DesertBarLanding() {
  const reduced = useReducedMotion();
  const introSpacerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: introSpacerRef,
    offset: ["start start", "end start"],
  });

  const p = useSpring(scrollYProgress, {
    stiffness: 92,
    damping: 34,
    mass: 0.42,
    restDelta: 0.001,
  });

  const logoScale = useTransform(p, [0, 0.78], [1, 4.5]);
  const logoOpacity = useTransform(p, [0.4, 0.88], [1, 0]);
  const blackOpacity = useTransform(p, [0, 0.82], [1, 0]);
  const hintOpacity = useTransform(p, [0, 0.15], [1, 0]);

  useEffect(() => {
    if (reduced) return;
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
    return () => {
      if ("scrollRestoration" in history) {
        history.scrollRestoration = "auto";
      }
    };
  }, [reduced]);

  if (reduced) {
    return (
      <div className="relative min-h-svh bg-void text-pure">
        <HeroVideoPreload />
        <LuxuryGradientBackdrop />
        <LuxuryFilmLayer />
        <div className="flex min-h-svh flex-col items-center justify-center px-4 py-16">
          <BrandLogo compact />
        </div>
        <main id="main-content" className="relative z-40">
          <HeroVideoSection />
          <StatementSection />
          <SwiperHeroSection />
          <ExperienceMenus />
          <FoodGallerySection />
          <SiteFooter />
        </main>
      </div>
    );
  }

  return (
    <div className="relative min-h-svh bg-void text-pure">
      <HeroVideoPreload />
      <LuxuryGradientBackdrop />
      <LuxuryFilmLayer />
      <Fireflies journeyProgress={p} />
      <LuxuryCursor />

      <motion.div
        className="fixed inset-0 z-[10] bg-black"
        style={{ opacity: blackOpacity }}
        aria-hidden
      />

      <motion.div
        className="pointer-events-none fixed inset-0 z-[25] flex items-center justify-center"
        style={{ scale: logoScale, opacity: logoOpacity }}
      >
        <BrandLogo variant="journey" />
      </motion.div>

      <motion.div
        className="pointer-events-none fixed bottom-10 inset-x-0 z-[26] flex justify-center"
        style={{ opacity: hintOpacity }}
      >
        <HeroScrollHint embedded />
      </motion.div>

      <JourneySmokeOverlay progress={p} />

      <div
        ref={introSpacerRef}
        className="relative h-[168vh] w-full shrink-0"
        aria-hidden
      />

      <HeroVideoSection />

      <main id="main-content" className="relative z-40 pt-8 md:pt-12">
        <StatementSection />
        <SwiperHeroSection />
        <ExperienceMenus />
        <FoodGallerySection />
        <SiteFooter />
      </main>
    </div>
  );
}
