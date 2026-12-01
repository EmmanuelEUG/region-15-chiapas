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
    "Viaje interactivo de exhibición cultural, tradicional y geográfica por la Región XV de Chiapas: Meseta Comiteca Tojolabal y sus 7 municipios.",
  openGraph: {
    title: "Región XV de Chiapas · Meseta Comiteca Tojolabal",
    description:
      "Recorre la Meseta Comiteca Tojolabal: relieve, climas, flora, fauna, identidad tojolabal, trajes, recetas comitecas, personajes ilustres y huertas de guayaba.",
    locale: "es_MX",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#241C14",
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
      <body className="bg-[#FCF8EE] text-[#241C14] font-sans antialiased selection:bg-[#FFE04A]/50 selection:text-[#241C14]">
        {children}
      </body>
    </html>
  );
}
