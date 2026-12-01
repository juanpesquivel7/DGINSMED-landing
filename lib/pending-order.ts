// Guarda el pedido que se está pagando para disparar el evento Purchase
// del píxel cuando Mercado Pago devuelve al usuario a /checkout/exito.

const STORAGE_KEY = "dginsmed_pending_order";
const TRACKED_KEY = "dginsmed_tracked_payments";

export interface PendingOrder {
  orderId: string;
  value: number;
  currency: string;
  contentIds: string[];
  numItems: number;
}

export function savePendingOrder(order: PendingOrder) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(order));
  } catch {
    // ignore
  }
}

export function takePendingOrder(): PendingOrder | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    window.localStorage.removeItem(STORAGE_KEY);
    return JSON.parse(raw) as PendingOrder;
  } catch {
    return null;
  }
}

// Evita contar dos veces la misma compra si el usuario recarga la página.
export function markPaymentTracked(paymentId: string): boolean {
  try {
    const list: string[] = JSON.parse(
      window.localStorage.getItem(TRACKED_KEY) ?? "[]"
    );
    if (list.includes(paymentId)) return false;
    window.localStorage.setItem(
      TRACKED_KEY,
      JSON.stringify([...list, paymentId].slice(-20))
    );
    return true;
  } catch {
    return true;
  }
}
