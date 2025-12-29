import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Acristo Terms",
  description: "Terms and Conditions & Privacy Policy",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <nav className="bg-[#1B1B1A] border-b border-[#AF4510]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center">
                <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
                  <Image 
                    src="/ZuJOWwkAR3Mi2PZ63t7GYKZXg.png" 
                    alt="Acristo Logo" 
                    width={120}
                    height={40}
                    className="h-10 w-auto"
                    priority
                  />
                </Link>
              </div>
              <div className="flex space-x-4">
                <Link
                  href="/privacy"
                  className="text-white hover:text-[#AF4510] px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms"
                  className="text-white hover:text-[#AF4510] px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Terms & Conditions
                </Link>
              </div>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
