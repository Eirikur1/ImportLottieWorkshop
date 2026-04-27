import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

// STUDENT STEP 6:
// These values control the browser tab title and search/social preview text.
export const metadata: Metadata = {
  title: "Lottie Workshop",
  description: "Hero animation with Lottie + Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen flex flex-col bg-(--color-background) antialiased">
        {children}
      </body>
    </html>
  );
}
