import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";
import { LanguageProvider } from "@/lib/language-context";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { MetaPixel } from "@/components/MetaPixel";
import { GoogleTag } from "@/components/GoogleTag";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://dginsmed.online"
  ),
  // Cada página define su propio título; el template agrega la marca.
  title: {
    default: "DG-INSMED | Autoinyectores DG-Ject",
    template: "%s | DG-INSMED",
  },
  description:
    "El autoinyector argentino para semaglutida, tirzepatida, insulina, esclerosis múltiple, hormona de crecimiento, urología y más.",
  // Verificación del dominio en Meta Business (Seguridad de la marca → Dominios).
  ...(process.env.NEXT_PUBLIC_META_DOMAIN_VERIFICATION
    ? {
        verification: {
          other: {
            "facebook-domain-verification":
              process.env.NEXT_PUBLIC_META_DOMAIN_VERIFICATION,
          },
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LanguageProvider>
          <CartProvider>
            <Header />
            <main className="flex flex-1 flex-col">{children}</main>
            <Footer />
            <CartDrawer />
            <WhatsAppButton />
            <MetaPixel />
            <GoogleTag />
          </CartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
