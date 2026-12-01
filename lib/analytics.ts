// Un solo punto para medir: manda cada evento al píxel de Meta y,
// traducido a los eventos de ecommerce de GA4, a Google Analytics.

import { trackPixel, type PixelEvent } from "@/lib/meta-pixel";
import { gtagEvent } from "@/lib/gtag";

const GA_EVENT: Partial<Record<PixelEvent, string>> = {
  ViewContent: "view_item",
  AddToCart: "add_to_cart",
  InitiateCheckout: "begin_checkout",
  Purchase: "purchase",
  Contact: "whatsapp_click",
};

export function track(
  event: PixelEvent,
  params?: Record<string, unknown>,
  eventId?: string
) {
  trackPixel(event, params, eventId);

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
    ...(event === "Contact" && typeof p.content_name === "string"
      ? { link_location: p.content_name }
      : {}),
  });
}
