"use client";

import React, { useEffect } from "react";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    // Completely bypass Lenis and GSAP on mobile/touch screens to preserve native scrolling and eliminate TBT
    const isTouchOrMobile =
      window.matchMedia("(pointer: coarse)").matches ||
      window.innerWidth < 1024 ||
      "ontouchstart" in window;

    if (isTouchOrMobile) {
      return;
    }

    let lenisInstance: any = null;
    let gsapInstance: any = null;
    let updateLenis: ((time: number) => void) | null = null;
    let isDestroyed = false;

    Promise.all([
      import("lenis"),
      import("gsap"),
      import("gsap/ScrollTrigger"),
    ])
      .then(([{ default: Lenis }, { default: gsap }, { ScrollTrigger }]) => {
        if (isDestroyed) return;

        gsap.registerPlugin(ScrollTrigger);

        lenisInstance = new Lenis({
          duration: 1.2,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
        });

        lenisInstance.on("scroll", ScrollTrigger.update);

        updateLenis = (time: number) => {
          lenisInstance?.raf(time * 1000);
        };

        gsap.ticker.add(updateLenis);
        gsap.ticker.lagSmoothing(0);
        gsapInstance = gsap;
      })
      .catch((err) => {
        console.warn("Smooth scroll initialization skipped:", err);
      });

    return () => {
      isDestroyed = true;
      if (lenisInstance) {
        lenisInstance.destroy();
      }
      if (gsapInstance && updateLenis) {
        gsapInstance.ticker.remove(updateLenis);
      }
    };
  }, []);

  return <>{children}</>;
}
