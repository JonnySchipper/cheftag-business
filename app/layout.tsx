import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cheftag Solutions - Food Safety Labeling for Restaurants",
  description:
    "The fastest way to label food so it never expires on the shelf. Built for independent restaurants who need real food safety — not enterprise software.",
  keywords: [
    "restaurant food safety",
    "food labeling",
    "expiration tracking",
    "restaurant technology",
    "kitchen management",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen flex flex-col bg-background text-foreground antialiased">
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
