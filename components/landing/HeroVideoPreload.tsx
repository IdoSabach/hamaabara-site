"use client";

import { useEffect } from "react";
import { HERO_VIDEO } from "@/lib/site";

/** טוען את הסרטון ברקע מיד עם פתיחת הדף */
export function HeroVideoPreload() {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "video";
    link.href = HERO_VIDEO.src;
    link.type = "video/mp4";
    document.head.appendChild(link);

    const video = document.createElement("video");
    video.preload = "auto";
    video.src = HERO_VIDEO.src;
    video.muted = true;
    video.playsInline = true;
    video.setAttribute("aria-hidden", "true");
    video.style.cssText =
      "position:absolute;width:0;height:0;opacity:0;pointer-events:none;overflow:hidden";
    document.body.appendChild(video);
    video.load();

    return () => {
      link.remove();
      video.remove();
    };
  }, []);

  return null;
}
