import type { Metadata } from "next";
import { Inter, Fira_Code } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap"
});

const fira = Fira_Code({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Somut AI Lab",
  description:
    "Yapay zekayı somutlaştırarak öğrenmenizi sağlayan etkileşimli 3D eğitim paneli."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${inter.variable} ${fira.variable}`}>
      <body>{children}</body>
    </html>
  );
}
