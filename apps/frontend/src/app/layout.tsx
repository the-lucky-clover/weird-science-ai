import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./styles/globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Weird Science | Local AI Video Forge",
  description: "RTX 3080 powered NSFW deepfake video generation platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-mono bg-black text-white min-h-screen overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}
