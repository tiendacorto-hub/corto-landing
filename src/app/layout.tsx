import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CORTO — Camisas Made in Spain",
  description:
    "Camisas atemporales fabricadas en España. Ni modernos por moda, ni clásicos por obligación. Desde 45€.",
  keywords: ["camisas", "moda masculina", "made in spain", "ropa hombre", "camisa clásica"],
  openGraph: {
    title: "CORTO — Camisas Made in Spain",
    description: "Ni modernos por moda, ni clásicos por obligación.",
    type: "website",
    locale: "es_ES",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
