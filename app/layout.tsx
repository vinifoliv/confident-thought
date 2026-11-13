import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Libertinus_Serif, Roboto } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "confident thought",
    template: "%s · confident thought",
  },
  description:
    "Um lar humilde para pensamentos confiantes — ensaios e reflexões escritas sem pressa.",
  openGraph: {
    title: "confident thought",
    description:
      "Um lar humilde para pensamentos confiantes — ensaios e reflexões escritas sem pressa.",
    type: "website",
    locale: "pt_BR",
  },
};

const libertinusSerif = Libertinus_Serif({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-libertinus-serif",
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  adjustFontFallback: false,
});

const roboto = Roboto({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-roboto",
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${libertinusSerif.variable} ${roboto.variable}`}
    >
      <body className="flex min-h-dvh flex-col bg-background text-foreground">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-foreground focus:px-5 focus:py-2.5 focus:font-sans focus:text-sm focus:text-background"
        >
          Pular para o conteúdo
        </a>
        <Navbar />
        <main id="conteudo" className="flex flex-1 flex-col">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
