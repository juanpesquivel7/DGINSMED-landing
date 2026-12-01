// Google tag (GA4). El ID es público; se puede pisar con NEXT_PUBLIC_GA_ID.
// Solo se activa en producción para no ensuciar las métricas con desarrollo.
// Creamos dataLayer + gtag + config nosotros antes del primer evento, así
// los eventos que salen antes de que cargue gtag.js quedan en cola en orden.

export const GA_ID =
  process.env.NODE_ENV === "production"
    ? process.env.NEXT_PUBLIC_GA_ID || "G-VPQ0X16E7D"
    : "";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let configured = false;

export function ensureGtag(): ((...args: unknown[]) => void) | null {
  if (typeof window === "undefined" || !GA_ID) return null;
  if (!window.gtag) {
    window.dataLayer = window.dataLayer || [];
    // gtag.js necesita el objeto `arguments`, no un array.
    window.gtag = function () {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
  }
  if (!configured) {
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
    configured = true;
  }
  return window.gtag;
}

export function gtagEvent(name: string, params?: Record<string, unknown>) {
  const gtag = ensureGtag();
  if (gtag) gtag("event", name, params ?? {});
}
