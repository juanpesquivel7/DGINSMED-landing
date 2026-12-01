// Un solo punto para medir: manda cada evento al píxel de Meta y,
// traducido a los eventos de ecommerce de GA4, a Google Analytics.

import { trackPixel, type PixelEvent } from "@/lib/meta-pixel";
import { gtagEvent } from "@/lib/gtag";

// Pasos del embudo:
// view_item → add_to_cart → begin_checkout → add_shipping_info
// → add_payment_info (sale a Mercado Pago) → purchase
export type AnalyticsEvent = PixelEvent | "AddShippingInfo";

// Eventos que solo van a GA4 (Meta no tiene un estándar equivalente).
const GA_ONLY = new Set<AnalyticsEvent>(["AddShippingInfo"]);

const GA_EVENT: Partial<Record<AnalyticsEvent, string>> = {
  ViewContent: "view_item",
  AddToCart: "add_to_cart",
  InitiateCheckout: "begin_checkout",
  AddShippingInfo: "add_shipping_info",
  AddPaymentInfo: "add_payment_info",
  Purchase: "purchase",
  Contact: "whatsapp_click",
};

export function track(
  event: AnalyticsEvent,
  params?: Record<string, unknown>,
  eventId?: string
) {
  if (!GA_ONLY.has(event)) trackPixel(event as PixelEvent, params, eventId);

  const gaName = GA_EVENT[event];
  if (!gaName) return; // PageView lo cuenta GA4 automáticamente

  const p = params ?? {};
  const ids = Array.isArray(p.content_ids) ? (p.content_ids as string[]) : [];
  gtagEvent(gaName, {
    ...(typeof p.value === "number" ? { value: p.value } : {}),
    ...(typeof p.currency === "string" ? { currency: p.currency } : {}),
    ...(ids.length
      ? {
          items: ids.map((id) => ({
            item_id: id,
            ...(ids.length === 1 && typeof p.content_name === "string"
              ? { item_name: p.content_name }
              : {}),
          })),
        }
      : {}),
    ...(event === "Purchase" && eventId ? { transaction_id: eventId } : {}),
    ...(typeof p.shipping_tier === "string"
      ? { shipping_tier: p.shipping_tier }
      : {}),
    ...(typeof p.payment_type === "string"
      ? { payment_type: p.payment_type }
      : {}),
    ...(event === "Contact" && typeof p.content_name === "string"
      ? { link_location: p.content_name }
      : {}),
  });
}
