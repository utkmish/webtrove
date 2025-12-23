import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Trove - Your Secure Document Vault",
  description: "Scan. Encrypt. Own. Completely offline. Trove is a privacy-focused document vault app for iOS with AES-256 encryption and biometric security.",
  keywords: ["document vault", "offline", "encryption", "privacy", "iOS app", "secure storage"],
  authors: [{ name: "Trove" }],
  openGraph: {
    title: "Trove - Your Secure Document Vault",
    description: "Scan. Encrypt. Own. Completely offline.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
