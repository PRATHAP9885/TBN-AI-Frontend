import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

/**
 * Inter — the UI/body/system typeface. Variable font, self-hosted by Next.
 * Powers navigation, forms, buttons, and all reading content.
 */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

/**
 * Fraunces — the display serif. Reserved for hero and section headlines only,
 * where its warmth signals establishment and trust.
 */
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  // Optical sizing gives large headings their premium, high-contrast cut.
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: {
    default: "The Bharat Nivas — Trusted, AI-Powered Real Estate in India",
    template: "%s · The Bharat Nivas",
  },
  description:
    "The Bharat Nivas helps you buy and rent property with confidence — verified listings, honest pricing, and no broker spam. Trust first, always.",
  applicationName: "The Bharat Nivas",
  authors: [{ name: "The Bharat Nivas" }],
  keywords: [
    "real estate India",
    "verified property",
    "buy home India",
    "rent home India",
    "trusted property platform",
  ],
  openGraph: {
    title: "The Bharat Nivas — Trusted, AI-Powered Real Estate in India",
    description:
      "Verified listings, honest pricing, and no broker spam. India's trust-first property platform.",
    siteName: "The Bharat Nivas",
    locale: "en_IN",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b1f3a",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground font-sans">
        {/* Accessibility: keyboard users jump straight to content */}
        <a
          href="#main-content"
          className="sr-only rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50"
        >
          Skip to main content
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
