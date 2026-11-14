import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "taegyeong.dev",
  description: "taegyeongkim",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning className="scroll-smooth">
      <body className={`${inter.className} bg-[#FFFFFF] dark:bg-[#1A1A1A] text-zinc-900 dark:text-zinc-100 transition-colors duration-300 min-h-screen antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}