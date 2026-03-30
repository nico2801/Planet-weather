import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Planet Weather — Météo Interplanétaire",
  description: "Découvrez la météo de chaque planète du système solaire en temps réel.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${geistSans.variable} h-full antialiased dark`}>
      <body className="min-h-full bg-zinc-950 text-white font-sans">{children}</body>
    </html>
  );
}
