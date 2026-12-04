import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

import ThemeProvider from "@/components/providers/ThemeProvider";
import Navbar from "@/components/layout/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://your-domain.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "GreenShop | Discover Your Style",
    template: "%s | GreenShop",
  },

  description:
    "Discover quality fashion and lifestyle products at GreenShop. Explore our latest collections and find your perfect style.",

  applicationName: "GreenShop",

  keywords: [
    "GreenShop",
    "online shopping",
    "fashion store",
    "clothing",
    "men's fashion",
    "women's fashion",
    "fashion collection",
    "online fashion store",
  ],

  authors: [{ name: "GreenShop" }],
  creator: "GreenShop",
  publisher: "GreenShop",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "GreenShop",
    title: "GreenShop | Discover Your Style",
    description: "Explore quality fashion and lifestyle products at GreenShop.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "GreenShop - Discover Your Style",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "GreenShop | Discover Your Style",
    description: "Explore quality fashion and lifestyle products at GreenShop.",
    images: ["/images/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },

  category: "shopping",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    {
      media: "(prefers-color-scheme: light)",
      color: "#f8f7f4",
    },
    {
      media: "(prefers-color-scheme: dark)",
      color: "#101815",
    },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col antialiased">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
