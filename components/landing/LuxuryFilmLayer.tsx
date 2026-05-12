"use client";

/**
 * וינייט + רעש סרט — מעל הרקע, מתחת לשכבות המסע (נשאר גלוי דרך אזורים שקופים).
 */
export function LuxuryFilmLayer() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[6] overflow-hidden"
      aria-hidden
    >
      <div className="luxury-vignette absolute inset-0" />
      <div className="luxury-film-noise absolute inset-0 bg-repeat [background-size:220px_220px]" />
    </div>
  );
}
