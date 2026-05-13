"use client";

import {
  motion,
  useMotionTemplate,
  useTransform,
  type MotionValue,
} from "framer-motion";

type JourneySmokeOverlayProps = {
  progress: MotionValue<number>;
};

/** עשן שמתעבה בגלילת המסע ומתפוגג לקראת הסרטון */
export function JourneySmokeOverlay({ progress }: JourneySmokeOverlayProps) {
  const veil = useTransform(progress, [0.18, 0.62, 0.96], [0, 0.94, 0]);
  const haze = useTransform(progress, [0.25, 0.75], [0.35, 1]);
  const noise = useTransform(progress, [0.3, 0.8], [0.08, 0.22]);
  const blurPx = useTransform(progress, [0.22, 0.78], [0, 24]);
  const blurFilter = useMotionTemplate`blur(${blurPx}px)`;

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-[28] overflow-hidden"
      style={{ opacity: veil }}
      aria-hidden
    >
      <motion.div
        className="journey-smoke-drift absolute inset-[-18%]"
        style={{ filter: blurFilter }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_50%_100%,rgba(210,210,215,0.55),transparent_58%)]" />
        <motion.div
          className="absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_30%_40%,rgba(255,255,255,0.2),transparent_55%)]"
          style={{ opacity: haze }}
        />
        <motion.div
          className="absolute inset-0 bg-[radial-gradient(ellipse_100%_75%_at_72%_58%,rgba(185,185,195,0.38),transparent_52%)]"
          style={{ opacity: haze }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_18%,rgba(240,240,245,0.28),transparent_48%)]" />
        <motion.div
          className="journey-smoke-noise absolute inset-0 mix-blend-soft-light"
          style={{ opacity: noise }}
        />
      </motion.div>
    </motion.div>
  );
}
