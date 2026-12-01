// Atribución de campañas: guarda UTMs y fbclid del último ingreso con
// parámetros de campaña (30 días) para mandarlos a Mercado Pago junto con
// la compra. Así cada venta llega con el anuncio que la originó, aunque Meta
// restrinja los eventos de la cuenta.

const STORAGE_KEY = "dginsmed_attribution";
const MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;

const PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid",
] as const;

export type Attribution = Partial<Record<(typeof PARAMS)[number], string>> & {
  landing_page?: string;
  captured_at?: string;
};

export function captureAttribution() {
  if (typeof window === "undefined") return;
  const search = new URLSearchParams(window.location.search);
  const found: Attribution = {};
  for (const key of PARAMS) {
    const value = search.get(key);
    if (value) found[key] = value.slice(0, 200);
  }
  if (Object.keys(found).length === 0) return;

  found.landing_page = window.location.pathname;
  found.captured_at = new Date().toISOString();
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(found));
  } catch {
    // localStorage no disponible (modo privado, etc.)
  }
}

export function getAttribution(): Attribution | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as Attribution;
    const age = Date.now() - new Date(data.captured_at ?? 0).getTime();
    if (!(age < MAX_AGE_MS)) {
      window.localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return data;
  } catch {
    return null;
  }
}
