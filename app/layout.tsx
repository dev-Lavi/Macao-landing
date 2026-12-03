import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://macaoai.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MacaoAI — Speak a new language before you land",
    template: "%s · MacaoAI",
  },
  description:
    "Chat with Macao, your AI owl tutor, in 20 languages. Real voice conversations, gentle corrections and travel missions that prepare you for the moment it matters.",
  applicationName: "MacaoAI",
  keywords: [
    "language learning",
    "AI language tutor",
    "speaking practice",
    "pronunciation",
    "CEFR",
    "travel languages",
  ],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "MacaoAI",
    title: "MacaoAI — Speak a new language before you land",
    description:
      "A voice-first AI tutor for 20 languages. Real conversations, gentle corrections and real-world travel missions.",
    images: [
      {
        url: "/assets/og-image.png",
        width: 1392,
        height: 752,
        alt: "Macao the owl, the MacaoAI mascot, with speech bubbles",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MacaoAI — Speak a new language before you land",
    description:
      "A voice-first AI tutor for 20 languages. Real conversations, gentle corrections and real-world travel missions.",
    images: ["/assets/og-image.png"],
  },
  icons: {
    icon: "/assets/logo-owl.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#F7F4F2",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=clash-grotesk@500,600,700&display=swap"
        />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brown focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
