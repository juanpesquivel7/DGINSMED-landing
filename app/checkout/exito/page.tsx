"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/language-context";
import { trackPixel } from "@/lib/meta-pixel";
import { markPaymentTracked, takePendingOrder } from "@/lib/pending-order";

export default function CheckoutSuccessPage() {
  const { t } = useLanguage();

  // Mercado Pago vuelve con ?collection_status=approved&payment_id=...
  // Disparamos Purchase una sola vez por pago, con el valor del pedido.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const status = params.get("collection_status") ?? params.get("status");
    const paymentId = params.get("payment_id") ?? params.get("collection_id");
    if (status !== "approved" || !paymentId) return;
    if (!markPaymentTracked(paymentId)) return;

    const order = takePendingOrder();
    if (!order) return;
    trackPixel(
      "Purchase",
      {
        content_ids: order.contentIds,
        content_type: "product",
        num_items: order.numItems,
        value: order.value,
        currency: order.currency,
      },
      order.orderId
    );
  }, []);

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-24 text-center">
      <h1 className="text-2xl font-semibold text-foreground">
        {t("successTitle")}
      </h1>
      <p className="text-foreground/70">{t("successMessage")}</p>
      <Link
        href="/rastreo"
        className="rounded-full bg-action-500 px-6 py-3 text-sm font-semibold text-white hover:bg-action-600"
      >
        {t("successCta")}
      </Link>
    </div>
  );
}
