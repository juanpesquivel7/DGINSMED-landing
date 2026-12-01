import type { Metadata } from "next";

export const metadata: Metadata = {
  // Un título propio en un layout corta la plantilla del root: la repetimos.
  title: { default: "Productos", template: "%s | DG-INSMED" },
  description:
    "Catálogo de autoinyectores DG-Ject: modelos automáticos y semiautomáticos para jeringas de 1 ml y prellenadas. Fabricados en Rosario, Argentina.",
};

export default function ProductosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
