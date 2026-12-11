import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AmbientField } from "@/components/AmbientField";
import { CelebrationOverlay } from "@/components/CelebrationOverlay";
import { Navbar } from "@/components/Navbar";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Oyen CPNS — Belajar SKD Seru & Gamified",
  description:
    "Aplikasi latihan CPNS SKD (TWK, TIU, TKP) bergaya gamification bersama Oyen Si Kucing Pejuang NIP.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={jakarta.variable}>
      <body className="min-h-screen pb-20 md:pb-10">
        <AmbientField />
        <Navbar />
        <CelebrationOverlay />
        <main className="mx-auto w-full max-w-4xl px-3 pt-3 sm:px-4 sm:pt-5">
          {children}
        </main>
      </body>
    </html>
  );
}
