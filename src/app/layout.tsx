import type { Metadata } from "next";
import "./globals.css";
import LenisProvider from "@/components/providers/LenisProvider";
import { DarkModeProvider } from "@/components/providers/DarkModeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ParticleCanvas from "@/components/ambient/ParticleCanvas";
import CustomCursor from "@/components/ambient/CustomCursor";

export const metadata: Metadata = {
  title: "SVK Packaging | Premium Cardboard Solutions",
  description: "Where Every Box Tells a Story. Crafting premium cardboard packaging that protects your products and elevates your brand.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased selection:bg-kraft-300/50">
        <DarkModeProvider>
          <LenisProvider>
            {/* Ambient Effects */}
            <ParticleCanvas />
            <div className="paper-grain" />
            <div className="vignette-overlay" />
            <CustomCursor />

            {/* Layout */}
            <Navbar />
            <main className="relative z-10">{children}</main>
            <Footer />
          </LenisProvider>
        </DarkModeProvider>
      </body>
    </html>
  );
}
