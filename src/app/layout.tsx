import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AppBar } from "@/components/ui/app-bar";
import { BottomNav } from "@/components/ui/bottom-nav";
import { Rodape } from "@/components/ui/rodape";
import { Toaster } from "@/components/ui/toast";

export const metadata: Metadata = {
  title: "EncontraLar — Eletrônicos, Games e Informática",
  description: "PlayStation 5, iPhone, notebooks, fones de ouvido e mais. Entrega rápida, preço justo e estoque real.",
  icons: { icon: "/favicon.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B0710",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@300..900&family=Manrope:wght@400..800&family=Playfair+Display:wght@700..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-creme text-tinta font-sans min-h-screen flex flex-col selection:bg-acai-600 selection:text-white">
        <AppBar />
        <div className="flex-1 flex flex-col">{children}</div>
        <Rodape />
        <BottomNav />
        <Toaster />
      </body>
    </html>
  );
}
