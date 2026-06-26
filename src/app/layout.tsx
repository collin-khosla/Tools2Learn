import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { MainLayout } from "@/components/layout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tools2Learn — Smart Tools for Better Learning",
  description:
    "Tools2Learn was created to simplify studying and make learning more efficient and accessible. Find ELA book archives, peer feedback, and community study tools in one free hub.",
  metadataBase: new URL("https://tools2learn.com"),
  openGraph: {
    title: "Tools2Learn — Smart Tools for Better Learning",
    description:
      "Explore ELA archives, peer feedback, and community study tools designed for students.",
    type: "website",
    siteName: "Tools2Learn",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tools2Learn — Smart Tools for Better Learning",
    description:
      "Explore ELA archives, peer feedback, and community study tools designed for students.",
  },
  robots: {
    index: true,
    follow: true,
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
      <body className="min-h-full flex flex-col">
        <MainLayout>{children}</MainLayout>
      </body>
    </html>
  );
}
