import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Libertinus_Serif, Roboto } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "confident thought",
  description: "Thoughts thought for confidents.",
  icons: { icon: [] },
};

const libertinusSerif = Libertinus_Serif({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-libertinus-serif",
  weight: "400",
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
      <body className="min-h-dvh flex flex-col">
        <Navbar />
        <main className="flex flex-col flex-1 pt-32 pb-32">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
