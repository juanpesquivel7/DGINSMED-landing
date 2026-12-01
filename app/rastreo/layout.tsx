import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Seguimiento de pedido",
  robots: { index: false, follow: true },
};

export default function RastreoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
