// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "700", "900"] });

export const metadata: Metadata = {
  title: {
    default: "JLOS Rooms | Foreigner-Friendly Apartments in Japan",
    template: "%s | JLOS Rooms"
  },
  description: "Find premium selected apartments with clear all-inclusive monthly prices. Easy move-in support in English for international residents.",
  robots: "index, follow", // 本番化したらここを index に
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}