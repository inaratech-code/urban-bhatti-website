import type { Metadata } from "next";
import { Bebas_Neue, Anton, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import ThreeBackground from "@/components/ThreeBackground";
import LoadingScreen from "@/components/LoadingScreen";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  /** Splash hides hero briefly — avoid unused font preload warnings */
  preload: false,
});

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  preload: false,
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-satoshi",
});

export const metadata: Metadata = {
  title: "Urban Bhatti | Smoked. Grilled. Urban.",
  description: "Modern food brand from Nepal focused on grilled food, street food, and smoky aesthetics.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`relative ${bebasNeue.variable} ${anton.variable} ${inter.variable}`}
    >
      <body className="relative antialiased">
        {/* Ensures next/font preloads are “used” immediately (avoids unused-preload warnings) */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 h-px w-px overflow-hidden opacity-0"
        >
          <span style={{ fontFamily: 'var(--font-bebas)' }}>.</span>
          <span style={{ fontFamily: 'var(--font-anton)' }}>.</span>
          <span style={{ fontFamily: 'var(--font-satoshi)' }}>.</span>
        </div>
        <LoadingScreen />
        <div className="noise-overlay" />
        <CustomCursor />
        <ThreeBackground />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
