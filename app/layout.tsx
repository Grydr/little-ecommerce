import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { Providers } from "@/context/providers";
import { Navbar } from "@/components/layout/Navbar";

import BackgroundImage from "@/assets/image/background-landingpage.jpg";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AlproShop",
  description: "Simple e-commerce built with Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Providers>
          <Navbar />
          <div
            style={{ backgroundImage: `url(${BackgroundImage.src})` }}
            className="h-[calc(100vh-73px)] bg-cover bg-center"
          >
            <main className="h-full p-6">{children}</main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
