import "../globals.css";
import type { Viewport } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { displayFont } from "@/lib/fonts";

export const viewport: Viewport = {
  themeColor: "#020204",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function DutchLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={displayFont.variable}>
      <body className="min-h-screen font-sans">
        <Header locale="nl" />
        {children}
        <Footer locale="nl" />
      </body>
    </html>
  );
}
