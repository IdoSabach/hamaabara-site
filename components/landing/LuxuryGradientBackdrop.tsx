"use client";

/**
 * רקע כמעט־שחור יוקרתי — ללא “כתמי זהב” בולטים; רק עומק וחום עדין בקצה התחתון.
 */
export function LuxuryGradientBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden bg-[#030201]"
      aria-hidden
    >
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 120% 80% at 50% 108%, rgba(52, 32, 14, 0.42) 0%, transparent 52%),
            radial-gradient(ellipse 70% 45% at 85% 12%, rgba(28, 22, 16, 0.22) 0%, transparent 48%),
            linear-gradient(178deg, #020101 0%, #060504 42%, #040302 100%)
          `,
        }}
      />
      <div className="luxury-backdrop-breathe pointer-events-none absolute inset-0 opacity-[0.35]" />
    </div>
  );
}
