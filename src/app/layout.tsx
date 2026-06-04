import type { Metadata, Viewport } from "next";
import { Poppins, Montserrat } from "next/font/google";
import JsonLd from "@/components/seo/JsonLd";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Carol Cestas & Encantos | Cestas de Presentes em Limeira - SP",
  description:
    "Cestas de presentes personalizadas, café da manhã, românticas e para datas especiais. Presentes feitos com carinho em Limeira - SP. Peça pelo WhatsApp!",
  keywords: [
    "cestas de presentes",
    "cestas café da manhã",
    "cestas românticas",
    "presentes personalizados",
    "Limeira SP",
    "Carol Cestas",
    "cestas para datas especiais",
  ],
  authors: [{ name: "Carol Cestas & Encantos" }],
  creator: "Carol Cestas & Encantos",
  openGraph: {
    title: "Carol Cestas & Encantos | Presentes que Encantam",
    description:
      "Cestas que transformam momentos em memórias inesquecíveis. Presentes personalizados para surpreender quem você ama.",
    type: "website",
    locale: "pt_BR",
    siteName: "Carol Cestas & Encantos",
  },
  twitter: {
    card: "summary_large_image",
    title: "Carol Cestas & Encantos",
    description:
      "Cestas de presentes personalizadas em Limeira - SP. Peça pelo WhatsApp!",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#FF5E95",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body
        className={`${poppins.variable} ${montserrat.variable} min-h-screen bg-[#FFF8F3] font-[family-name:var(--font-poppins)] text-[#333333] antialiased`}
      >
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
