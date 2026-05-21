import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/components/cart-provider";
import { WorldModeProvider } from "@/components/world-mode-provider";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "VANTA | Botines de fútbol premium en Argentina",
    template: "%s | VANTA"
  },
  description:
    "VANTA vende botines de fútbol 11, fútbol 5 y futsal en Argentina. Nike, Adidas, Puma, Mizuno y más, con compra directa por WhatsApp.",
  keywords: [
    "botines de fútbol",
    "botines Nike",
    "botines Adidas",
    "botines baratos",
    "botines futsal",
    "botines fútbol 5 Argentina",
    "botines fútbol 11"
  ],
  openGraph: {
    title: "VANTA | Dominá la cancha",
    description: "Botines premium para jugadores reales.",
    images: ["/brand/vanta-logo.png"],
    locale: "es_AR",
    type: "website"
  },
  icons: {
    icon: "/brand/vanta-logo.png",
    apple: "/brand/vanta-logo.png"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR">
      <body>
        <WorldModeProvider>
          <CartProvider>{children}</CartProvider>
        </WorldModeProvider>
      </body>
    </html>
  );
}
