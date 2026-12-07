import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-fraunces" });
const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "North Cottage — Lake District Retreat",
  description:
    "North Cottage, a beautifully renovated Lake District retreat in Bowness-on-Windermere, once owned by Beatrix Potter. Sleeps 8.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
