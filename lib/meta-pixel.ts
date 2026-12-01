// Meta Pixel (Facebook/Instagram Ads).
// El ID se configura con NEXT_PUBLIC_META_PIXEL_ID; si falta, todo es no-op.
// Instalamos el "stub" de fbq nosotros mismos para que los eventos que se
// disparan antes de que cargue fbevents.js queden en cola y no se pierdan.

export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "";

type FbqFn = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: FbqFn;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    fbq?: FbqFn;
    _fbq?: FbqFn;
  }
}

let initialized = false;

function ensureFbq(): FbqFn | null {
  if (typeof window === "undefined" || !META_PIXEL_ID) return null;

  if (!window.fbq) {
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue.push(args);
    } as FbqFn;
    fbq.queue = [];
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    window.fbq = fbq;
    if (!window._fbq) window._fbq = fbq;
  }

  if (!initialized) {
    window.fbq("init", META_PIXEL_ID);
    initialized = true;
  }
  return window.fbq;
}

export type PixelEvent =
  | "PageView"
  | "ViewContent"
  | "AddToCart"
  | "InitiateCheckout"
  | "AddPaymentInfo"
  | "Purchase"
  | "Contact";

export function trackPixel(
  event: PixelEvent,
  params?: Record<string, unknown>,
  eventId?: string
) {
  const fbq = ensureFbq();
  if (!fbq) return;
  if (eventId) fbq("track", event, params ?? {}, { eventID: eventId });
  else if (params) fbq("track", event, params);
  else fbq("track", event);
}
