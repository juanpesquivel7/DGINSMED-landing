import type { Metadata } from "next";

// Pasos del embudo: no se indexan en buscadores.
export const metadata: Metadata = {
  title: { default: "Checkout", template: "%s | DG-INSMED" },
  robots: { index: false, follow: false },
};

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
