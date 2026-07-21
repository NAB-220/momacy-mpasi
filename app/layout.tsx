import type { Metadata } from "next";
import { Outfit, Baloo_2 } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";

const outfit = Outfit({ 
  subsets: ["latin"],
  variable: "--font-outfit",
});

const baloo = Baloo_2({ 
  subsets: ["latin"],
  variable: "--font-baloo",
  weight: ["400", "500", "600", "700", "800"]
});

export const metadata: Metadata = {
  title: "Momacy MPASI",
  description: "MPASI bergizi lengkap, siap saji — tanpa ribet masak dari nol.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${outfit.variable} ${baloo.variable} font-sans bg-brand-cream text-slate-800 antialiased`}>
        <SmoothScroll>
          <Navbar />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
