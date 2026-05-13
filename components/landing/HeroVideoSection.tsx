"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { HERO_VIDEO } from "@/lib/site";

const PLAY_THRESHOLD = 0.32;

/** מסך מלא אחרי מסע הלוגו — דסקטופ ומובייל, גלילה אוטומטית בסיום */
export function HeroVideoSection() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const playedInViewRef = useRef(false);
  const advancedRef = useRef(false);
  const [buffering, setBuffering] = useState(true);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    video.pause();
    video.preload = "auto";
    video.load();

    const onReady = () => setBuffering(false);
    video.addEventListener("loadeddata", onReady);
    video.addEventListener("canplay", onReady);

    const unlockSound = () => {
      video.muted = false;
      void video.play().catch(() => {});
    };

    const playInView = async () => {
      try {
        video.muted = false;
        await video.play();
        playedInViewRef.current = true;
      } catch {
        video.muted = true;
        try {
          await video.play();
          playedInViewRef.current = true;
        } catch {
          /* ממתין למחווה */
        }
      }
    };

    const advanceAfterVideo = () => {
      if (advancedRef.current || !playedInViewRef.current) return;
      advancedRef.current = true;
      const next = document.getElementById("main-content");
      if (!next) return;
      next.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting && entry.intersectionRatio >= PLAY_THRESHOLD) {
          void playInView();
          return;
        }
        if (!entry.isIntersecting || entry.intersectionRatio < 0.08) {
          video.pause();
        }
      },
      { threshold: [0, 0.08, PLAY_THRESHOLD, 0.72] }
    );

    observer.observe(section);
    section.addEventListener("pointerdown", unlockSound, { once: true });
    section.addEventListener("wheel", unlockSound, { once: true, passive: true });
    video.addEventListener("ended", advanceAfterVideo);

    return () => {
      observer.disconnect();
      section.removeEventListener("pointerdown", unlockSound);
      section.removeEventListener("wheel", unlockSound);
      video.removeEventListener("ended", advanceAfterVideo);
      video.removeEventListener("loadeddata", onReady);
      video.removeEventListener("canplay", onReady);
    };
  }, [reduced]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const settleIntoFrame = () => {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const top = rect.top;
      if (top <= 0 || top >= vh * 0.42) return;
      if (Math.abs(top) < 4) return;
      section.scrollIntoView({ block: "start", behavior: "smooth" });
    };

    window.addEventListener("scrollend", settleIntoFrame);
    return () => window.removeEventListener("scrollend", settleIntoFrame);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero-video"
      className="relative isolate z-[40] h-svh min-h-svh w-full shrink-0 cursor-pointer overflow-hidden bg-black"
      aria-label={HERO_VIDEO.label}
    >
      {buffering && (
        <div
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 bg-black/55"
          aria-live="polite"
        >
          <span className="h-9 w-9 animate-spin rounded-full border border-gold/25 border-t-gold/90" />
          <p className="text-sm font-medium tracking-wide text-gold/80">טוען את הסרטון</p>
        </div>
      )}

      <video
        ref={videoRef}
        className="absolute inset-0 z-0 h-full w-full object-cover object-center"
        src={HERO_VIDEO.src}
        poster={HERO_VIDEO.poster}
        playsInline
        preload="auto"
        controls={false}
        disablePictureInPicture
        aria-label={HERO_VIDEO.label}
      />
    </section>
  );
}
