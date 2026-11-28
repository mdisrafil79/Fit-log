import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import Providers from "@/providers/FitLogProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Suspense } from "react";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
});

export const metadata: Metadata = {
  title: "FitLog | Workout Library",
  description:
    "FitLog is your dark, no-nonsense gym companion. Pick a lift, lock it into today's plan, and watch the week's work add up.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${oswald.variable}`}>
        <Providers>
          <Suspense fallback={<div className="min-h-[76px] border-b border-[#26282d]" />}>
            <Navbar />
          </Suspense>
          {children}
          <Footer />
        </Providers>

        <Toaster position="top-right" richColors theme="dark" />
      </body>
    </html>
  );
}
