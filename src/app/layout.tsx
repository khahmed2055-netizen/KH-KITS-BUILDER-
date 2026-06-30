import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import ParticleField from "@/components/ParticleField";

export const metadata: Metadata = {
  title: "KH Kit Builder",
  description: "KH Kit Builder - Create and design your own custom apparel with the ultimate 3D kit customizer. Contact: khahmed2055@gmail.com | +92 322 222 5074",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Oswald:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#050505] text-[#f8fafc] antialiased min-h-screen flex flex-col" style={{ fontFamily: "'Inter', sans-serif" }}>
        <CustomCursor />
        <ParticleField />
        <Header />
        <main className="flex-1 relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
