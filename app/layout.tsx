import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import AsciiCanvas from "@/components/AsciiCanvas";
import Header from "@/components/Header";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";

const grotesk = localFont({
  src: "./fonts/space-grotesk-latin.woff2",
  variable: "--font-grotesk",
  display: "swap",
  weight: "400 700",
  fallback: ["Arial", "sans-serif"],
});

const jetbrains = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  variable: "--font-jetbrains",
  display: "swap",
  weight: "400 600",
  fallback: ["ui-monospace", "monospace"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mzen.tech"),
  title: "mzen.tech — Arquitetura de Software & Sistemas Críticos",
  description:
    "Consultoria independente de engenharia. Arquitetura de software, sistemas críticos, IA aplicada e modernização de plataformas para operações que não podem parar.",
  keywords: [
    "arquitetura de software",
    "consultoria de tecnologia",
    "sistemas críticos",
    "engenharia de software",
    "inteligência artificial",
    "modernização de sistemas",
  ],
  authors: [{ name: "mzen.tech" }],
  openGraph: {
    title: "mzen.tech — Arquitetura de Software & Sistemas Críticos",
    description:
      "Engenharia independente para operações que não podem parar. Arquitetura, software e IA aplicada.",
    type: "website",
    locale: "pt_BR",
    images: [{ url: "/images/estrutura-01.jpg", width: 1400, height: 1051, alt: "Arquitetura de concreto em alto contraste" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${grotesk.variable} ${jetbrains.variable}`}>
      <body>
        <a className="skip-link" href="#conteudo">
          Ir para o conteúdo
        </a>
        <AsciiCanvas />
        <div className="ascii-scrim" aria-hidden="true" />
        <div className="blueprint-grid" aria-hidden="true" />
        <SmoothScroll />
        <ScrollProgress />
        <Header />
        <main id="conteudo" tabIndex={-1} className="relative z-10 focus:outline-none">
          {children}
        </main>
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
