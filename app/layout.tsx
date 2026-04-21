import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { personalInfo } from "@/lib/data";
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
  title: "Jishu Prakash | Computer Vision & ML Engineer",
  description: personalInfo.bio,
  metadataBase: new URL("https://jishuprakash.vercel.app"),
  openGraph: {
    title: "Jishu Prakash | Computer Vision & ML Engineer",
    description: personalInfo.bio,
    url: "https://jishuprakash.vercel.app",
    siteName: "Jishu Portfolio",
    images: [
      {
        url: "/profile-placeholder.svg",
        width: 1200,
        height: 630,
        alt: "Jishu Prakash portfolio preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/icon.svg",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#0a0a0f] text-slate-100">{children}</body>
    </html>
  );
}
