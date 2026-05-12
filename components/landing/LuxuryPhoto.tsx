"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import Image, { type ImageProps } from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type LuxuryPhotoProps = Omit<ImageProps, "onMouseMove" | "onMouseLeave"> & {
  className?: string;
  /** גלריית אוכל: בהיר יותר; בנייד (מגע) — מלא בהיר ללא tilt/hover */
  foodGallery?: boolean;
};

/** תמונה עם טיפול יוקרתי — גלריית אוכל: מוארת יותר; בנייד ללא אנימציית hover */
export function LuxuryPhoto({
  className = "",
  foodGallery = false,
  alt,
  ...props
}: LuxuryPhotoProps) {
  const reduced = useReducedMotion();
  const [coarsePointer, setCoarsePointer] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 220, damping: 32 });
  const sry = useSpring(ry, { stiffness: 220, damping: 32 });
  const rotateX = useTransform(sry, (v) => `${-v * 0.65}deg`);
  const rotateY = useTransform(srx, (v) => `${v * 0.65}deg`);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    const sync = () => setCoarsePointer(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const tiltOff = reduced || coarsePointer;

  const onMove = useCallback(
    (e: React.MouseEvent) => {
      if (tiltOff) return;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      ry.set(py * 9);
      rx.set(px * -9);
    },
    [rx, ry, tiltOff]
  );

  const onLeave = useCallback(() => {
    rx.set(0);
    ry.set(0);
  }, [rx, ry]);

  const imgFood =
    "h-full w-full object-cover brightness-[0.84] contrast-[1.03] saturate-[1.03] transition-[filter,transform] duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:brightness-[0.97] group-hover:saturate-[1.05] group-hover:scale-[1.015] [@media(pointer:coarse)]:!brightness-100 [@media(pointer:coarse)]:!saturate-[1.04] [@media(pointer:coarse)]:!contrast-[1.02] [@media(pointer:coarse)]:!scale-100";

  const imgDefault =
    "h-full w-full object-cover brightness-[0.38] contrast-[1.05] saturate-[0.88] transition-[filter,transform] duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:brightness-[0.92] group-hover:saturate-[1.02] group-hover:scale-[1.02]";

  const overlayFood =
    "luxury-photo-overlay pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/48 via-black/16 to-black/30 transition-[opacity,background] duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:from-black/28 group-hover:via-black/8 group-hover:to-black/20 [@media(pointer:coarse)]:from-black/0 [@media(pointer:coarse)]:via-transparent [@media(pointer:coarse)]:to-black/12";

  const overlayDefault =
    "luxury-photo-overlay pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/88 via-black/35 to-black/55 transition-[opacity,background] duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:from-black/35 group-hover:via-black/10 group-hover:to-black/25";

  return (
    <motion.figure
      ref={ref}
      className={`group relative isolate aspect-[21/11] w-full overflow-hidden rounded-sm [perspective:1200px] ${foodGallery ? "luxury-photo--food" : ""} ${className}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={
        tiltOff
          ? undefined
          : { rotateX, rotateY, transformStyle: "preserve-3d" }
      }
    >
      <div className="luxury-photo-depth absolute inset-0">
        <div className="relative h-full w-full [transform:translateZ(6px)]">
          <Image
            alt={alt ?? ""}
            {...props}
            className={foodGallery ? imgFood : imgDefault}
          />
        </div>
        <div className={foodGallery ? overlayFood : overlayDefault} aria-hidden />
      </div>
    </motion.figure>
  );
}
