import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Toaster } from "react-hot-toast";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://spray-scribe.vercel.app"),
  title: {
    default: "Spray Scribe — AI Content Generation Platform",
    template: "%s | Spray Scribe",
  },
  icons: {
    icon: "/icon",
    apple: "/apple-icon",
    shortcut: "/icon",
  },
  description:
    "Spray Scribe is a free AI content generation platform. Generate SEO blog posts, Instagram captions, YouTube descriptions with 30 SEO tags, product copy, video scripts, and code solutions in seconds. 10 free credits on signup.",
  verification: {
    google: "25k35CW6bMLgw11YqNIv_z9AUs1BAxtFRK0R_-5GFGE",
  },
  keywords: [
    "AI content generator",
    "free AI writing tool",
    "AI blog post generator",
    "Instagram caption generator AI",
    "YouTube description generator",
    "YouTube script generator AI",
    "product description generator",
    "AI code assistant",
    "SEO content generator",
    "spray scribe",
    "AI content creation platform",
    "free content generator",
  ],
  authors: [{ name: "Spray Scribe", url: "https://spray-scribe.vercel.app" }],
  creator: "Spray Scribe",
  publisher: "Spray Scribe",
  formatDetection: { email: false, address: false, telephone: false },
  alternates: {
    canonical: "https://spray-scribe.vercel.app",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://spray-scribe.vercel.app",
    title: "Spray Scribe — Free AI Content Generation Platform",
    description:
      "Generate blogs, Instagram captions, YouTube descriptions, product copy, and code with AI. Free to start — no credit card needed.",
    siteName: "Spray Scribe",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Spray Scribe — AI Content Generation Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Spray Scribe — Free AI Content Generation Platform",
    description:
      "Generate blogs, Instagram captions, YouTube descriptions, product copy, and code with AI. Free to start.",
    images: ["/og-image.png"],
    creator: "@sprayscribe",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

import { CustomCursor } from "@/components/ui/custom-cursor";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`} suppressHydrationWarning>
      <body className="bg-background antialiased selection:bg-blue-700 selection:text-white">
        <CustomCursor />
        <Providers>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: "rgba(15, 20, 40, 0.95)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#fff",
                backdropFilter: "blur(16px)",
                borderRadius: "12px",
                fontSize: "14px",
              },
              success: {
                iconTheme: { primary: "#22c55e", secondary: "#fff" },
              },
              error: {
                iconTheme: { primary: "#ef4444", secondary: "#fff" },
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}
