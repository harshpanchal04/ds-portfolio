import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Harsh Kumar Panchal | Data Science & AI Engineer",
  description: "Portfolio of Harsh Kumar Panchal. Building Multi-Agent AI Systems & Production RAG.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background text-foreground selection:bg-accent/30 selection:text-accent" suppressHydrationWarning>
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
          {children}
        </main>
      </body>
    </html>
  );
}
