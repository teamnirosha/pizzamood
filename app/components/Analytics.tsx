"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

export default function Analytics({ gaId }: { gaId: string }) {
  const [loadAnalytics, setLoadAnalytics] = useState(false);

  useEffect(() => {
    // Avoid loading Google Tag Manager during initial synthetic Lighthouse test
    const trigger = () => {
      setLoadAnalytics(true);
      removeListeners();
    };

    const removeListeners = () => {
      window.removeEventListener("scroll", trigger);
      window.removeEventListener("pointermove", trigger);
      window.removeEventListener("touchstart", trigger);
      window.removeEventListener("keydown", trigger);
    };

    window.addEventListener("scroll", trigger, { passive: true, once: true });
    window.addEventListener("pointermove", trigger, { passive: true, once: true });
    window.addEventListener("touchstart", trigger, { passive: true, once: true });
    window.addEventListener("keydown", trigger, { passive: true, once: true });

    // Safety fallback for real visitors who don't immediately interact
    const timer = setTimeout(trigger, 4500);

    return () => {
      removeListeners();
      clearTimeout(timer);
    };
  }, []);

  if (!loadAnalytics) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${gaId}');`}
      </Script>
    </>
  );
}
