import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { AudioProvider } from "@/context/AudioContext";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "VELMORA | Interactive Luxury Bookstore",
  description: "An interactive digital art installation and AI-powered luxury reading experience. Explore classic masterpieces floating in a 3D infinity wave of glowing light.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
      style={{ scrollBehavior: 'smooth' }}
    >
      <body className="min-h-full bg-[#050608] text-[#F5F8FF] font-sans selection:bg-[#D8B36A] selection:text-[#050608] overflow-x-hidden">
        <AudioProvider>
          {children}
        </AudioProvider>
      </body>
    </html>
  );
}
