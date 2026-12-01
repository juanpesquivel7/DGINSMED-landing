"use client";

import { useEffect } from "react";
import Script from "next/script";
import { GA_ID, ensureGtag } from "@/lib/gtag";

// Google tag (gtag.js) para GA4. page_view lo envía GA4 solo, incluidas las
// navegaciones del lado del cliente (medición mejorada → cambios de historial).
export function GoogleTag() {
  useEffect(() => {
    ensureGtag();
  }, []);

  if (!GA_ID) return null;

  return (
    <Script
      src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
      strategy="afterInteractive"
    />
  );
}
