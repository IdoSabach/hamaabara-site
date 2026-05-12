"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { BAR_NAME, BRAND_LOGO_PATH } from "@/lib/site";

type BrandLogoProps = {
  compact?: boolean;
  /** מסע: לוגו שקוף גדול במרכז */
  variant?: "journey" | "default";
  className?: string;
};

export function BrandLogo({
  compact = false,
  variant = "default",
  className = "",
}: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const onError = useCallback(() => setImgFailed(true), []);

  const journey = variant === "journey";
  const frame = compact
    ? "relative h-12 w-36 sm:h-14 sm:w-40"
    : journey
      ? "relative h-[min(32vh,280px)] w-[min(88vw,440px)] sm:h-[38vh] sm:w-[min(85vw,500px)]"
      : "relative h-[min(50vw,260px)] w-[min(92vw,560px)] sm:h-56 sm:w-[min(88vw,620px)] md:h-64 md:w-[min(82vw,680px)]";

  return (
    <div className={`relative select-none ${className}`} aria-label={BAR_NAME}>
      {!imgFailed ? (
        <div className={`${frame} mx-auto`}>
          <div className="relative h-full w-full">
            <Image
              src={BRAND_LOGO_PATH}
              alt={BAR_NAME}
              fill
              priority
              quality={95}
              sizes={
                compact
                  ? "180px"
                  : journey
                    ? "(max-width: 640px) 88vw, 500px"
                    : "(max-width: 640px) 92vw, 680px"
              }
              className="object-contain object-center"
              onError={onError}
            />
          </div>
        </div>
      ) : (
        <div className="relative px-6 py-3 sm:px-10 sm:py-4">
          <p
            className={`text-center font-semibold tracking-tight text-pure ${
              compact ? "text-xl sm:text-2xl" : "text-3xl sm:text-5xl md:text-6xl"
            }`}
          >
            {BAR_NAME}
          </p>
          <p
            className={`mt-1 text-center ${
              compact ? "text-[10px] sm:text-xs" : "text-xs sm:text-sm"
            }`}
            style={{ color: "rgba(212, 175, 55, 0.72)" }}
          >
            בר מסעדה · ירוחם
          </p>
        </div>
      )}
    </div>
  );
}
