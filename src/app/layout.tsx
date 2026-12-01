import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Región XV de Chiapas · Meseta Comiteca Tojolabal",
  description:
    "Experiencia interactiva de exhibición cultural, geográfica y natural sobre la Región XV de Chiapas: Meseta Comiteca Tojolabal y sus 7 municipios.",
  openGraph: {
    title: "Región XV de Chiapas · Meseta Comiteca Tojolabal",
    description:
      "Descubre el relieve, los climas, la biodiversidad, la identidad Tojolabal, las recetas comitecas, los personajes ilustres y los frutales de la Meseta Comiteca Tojolabal.",
    locale: "es_MX",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#071A17",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="bg-[#050C0B] text-[#F7F3EB] font-sans antialiased selection:bg-[#14B8A6]/30 selection:text-[#F7F3EB]">
        {children}
      </body>
    </html>
  );
}
