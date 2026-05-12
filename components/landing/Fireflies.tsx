"use client";

import {
  motion,
  useMotionValue,
  useTransform,
  type MotionValue,
} from "framer-motion";
import type { CSSProperties } from "react";
import { useMemo } from "react";

const N = 11;

type GlowSpec = {
  id: number;
  left: number;
  top: number;
  halo: number;
  core: number;
  duration: number;
  delay: number;
  driftDur: number;
  driftDelay: number;
  haloGradient: string;
  coreColor: string;
  coreGlow: string;
};

function useGlowSpecs(): readonly GlowSpec[] {
  return useMemo(
    () =>
      Array.from({ length: N }, (_, i) => ({
        id: i,
        left: (i * 19 + (i % 5) * 13) % 100,
        top: (i * 27 + (i % 4) * 17) % 100,
        halo: 48 + (i % 6) * 22,
        core: 2.5 + (i % 4) * 1.2,
        duration: 42 + (i % 8) * 14,
        delay: (i % 10) * 1.4,
        driftDur: 68 + (i % 7) * 22,
        driftDelay: (i % 9) * -3.2,
        haloGradient:
          i % 3 === 0
            ? "radial-gradient(circle, rgba(255,248,230,0.22) 0%, rgba(200,120,40,0.12) 35%, rgba(80,40,12,0.04) 62%, transparent 72%)"
            : i % 3 === 1
              ? "radial-gradient(circle, rgba(255,220,160,0.18) 0%, rgba(180,100,28,0.1) 40%, transparent 70%)"
              : "radial-gradient(circle, rgba(240,210,140,0.16) 0%, rgba(212,175,55,0.1) 38%, transparent 68%)",
        coreColor:
          i % 4 === 0
            ? "rgba(255, 245, 220, 0.92)"
            : i % 4 === 1
              ? "rgba(255, 200, 120, 0.85)"
              : "rgba(230, 190, 110, 0.88)",
        coreGlow:
          i % 2 === 0
            ? "0 0 18px rgba(255, 200, 140, 0.55), 0 0 42px rgba(180, 90, 30, 0.25)"
            : "0 0 14px rgba(255, 240, 210, 0.45), 0 0 36px rgba(212, 175, 55, 0.2)",
      })),
    []
  );
}

function FireflyOrb({
  spec,
  journeyP,
}: {
  spec: GlowSpec;
  journeyP: MotionValue<number>;
}) {
  const k = (t: number) => Math.min(Math.max(t, 0) / 0.9, 1);
  const pullX = useTransform(journeyP, (t) => `${(50 - spec.left) * 0.1 * k(t)}vw`);
  const pullY = useTransform(journeyP, (t) => `${(50 - spec.top) * 0.1 * k(t)}vw`);

  const wanderStyle = {
    width: spec.halo,
    height: spec.halo,
    ["--ff-base" as string]: `${spec.duration}s`,
    animationDelay: `${spec.delay}s`,
  } as CSSProperties;

  const driftStyle = {
    ["--drift-dur" as string]: `${spec.driftDur}s`,
    animationDelay: `${spec.driftDelay}s`,
  } as CSSProperties;

  return (
    <motion.span
      className="absolute will-change-transform"
      style={{
        left: `${spec.left}%`,
        top: `${spec.top}%`,
        x: pullX,
        y: pullY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      aria-hidden
    >
      <span className="firefly-wander relative block rounded-full" style={wanderStyle}>
        <span className="firefly-drift-inner absolute inset-0 block rounded-full" style={driftStyle}>
          <span
            className="pointer-events-none absolute inset-0 block rounded-full blur-[10px]"
            style={{ background: spec.haloGradient }}
          />
          <span
            className="pointer-events-none absolute left-1/2 top-1/2 block rounded-full"
            style={{
              width: spec.core,
              height: spec.core,
              transform: "translate(-50%, -50%)",
              background: spec.coreColor,
              boxShadow: spec.coreGlow,
            }}
          />
        </span>
      </span>
    </motion.span>
  );
}

type FirefliesProps = {
  journeyProgress?: MotionValue<number>;
};

export function Fireflies({ journeyProgress }: FirefliesProps) {
  const specs = useGlowSpecs();
  const fallbackP = useMotionValue(0);
  const p = journeyProgress ?? fallbackP;
  const fieldScale = useTransform(p, [0, 1], [1, 1.04]);
  const pullSafe = useTransform(p, (v) => Math.min(Math.max(v, 0), 1));

  const renderOrb = (s: GlowSpec) => {
    const wanderStyle = {
      width: s.halo,
      height: s.halo,
      ["--ff-base" as string]: `${s.duration}s`,
      animationDelay: `${s.delay}s`,
    } as CSSProperties;
    const driftStyle = {
      ["--drift-dur" as string]: `${s.driftDur}s`,
      animationDelay: `${s.driftDelay}s`,
    } as CSSProperties;

    return (
      <span
        key={s.id}
        className="absolute will-change-transform"
        style={{
          left: `${s.left}%`,
          top: `${s.top}%`,
          transform: "translate(-50%, -50%)",
        }}
      >
        <span className="firefly-wander relative block rounded-full" style={wanderStyle}>
          <span className="firefly-drift-inner absolute inset-0 block rounded-full" style={driftStyle}>
            <span
              className="pointer-events-none absolute inset-0 block rounded-full blur-[10px]"
              style={{ background: s.haloGradient }}
            />
            <span
              className="pointer-events-none absolute left-1/2 top-1/2 block rounded-full"
              style={{
                width: s.core,
                height: s.core,
                transform: "translate(-50%, -50%)",
                background: s.coreColor,
                boxShadow: s.coreGlow,
              }}
            />
          </span>
        </span>
      </span>
    );
  };

  if (!journeyProgress) {
    return (
      <div
        className="pointer-events-none fixed inset-0 z-[15] overflow-hidden"
        aria-hidden
      >
        {specs.map((s) => renderOrb(s))}
      </div>
    );
  }

  return (
    <motion.div
      className="fireflies-journey pointer-events-none fixed inset-0 z-[15] overflow-hidden"
      style={{
        scale: fieldScale,
        ["--journey-pull" as string]: pullSafe,
      }}
      aria-hidden
    >
      {specs.map((s) => (
        <FireflyOrb key={s.id} spec={s} journeyP={p} />
      ))}
    </motion.div>
  );
}
