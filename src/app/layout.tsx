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
  title: "Antigravity | Premium Digital Engineering & Design Agency",
  description: "Antigravity builds premium web experiences, dark cinematic landing pages, and high-fidelity interactive digital products.",
  keywords: ["Antigravity", "Creative Agency", "Next.js Portfolio", "Framer Motion", "Premium Web Design"],
  authors: [{ name: "Antigravity Team" }],
  openGraph: {
    title: "Antigravity | Premium Digital Engineering & Design Agency",
    description: "Antigravity builds premium web experiences, dark cinematic landing pages, and high-fidelity interactive digital products.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
      style={{ colorScheme: "dark" }}
    >
      <body className="min-h-full flex flex-col bg-space-black text-zinc-100 selection:bg-neon-cyan/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
