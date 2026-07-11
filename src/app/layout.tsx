import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Starfield } from "@/components/Starfield";
import { withBasePath } from "@/lib/base-path";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "alexanderdevcoding — full-stack разработка и автоматизация",
  description:
    "Full-stack разработка, SaaS-дашборды, боты и интеграции между сервисами. Портфолио из рабочих проектов, которые реально запускались.",
  icons: { icon: withBasePath("/favicon.png") },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full bg-bg text-ink">
        <Starfield />
        {children}
      </body>
    </html>
  );
}
