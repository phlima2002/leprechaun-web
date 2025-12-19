import type { Metadata } from "next";
// 1. Importar Space Grotesk do Google Fonts
import { Space_Grotesk } from "next/font/google";
import localFont from "next/font/local"; // Para a Satoshi (se você tiver o arquivo)
import "./globals.css";

// 2. Configurar a Space Grotesk
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk", // Variável CSS que usaremos
});

// Configuração da Satoshi (Opção via CDN no CSS é mais fácil se não tiver o arquivo local)
// Se não tiver a Satoshi local, vamos focar na Space Grotesk primeiro.

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* 3. Injetar a variável da fonte no body */}
      <body className={`${spaceGrotesk.variable} antialiased bg-woodsmoke-950`}>
        {children}
      </body>
    </html>
  );
}