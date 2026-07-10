import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aegissocial.example"),
  title: {
    default: "Aegis Social — Digital Trust Infrastructure for Social Accounts",
    template: "%s · Aegis Social",
  },
  description:
    "Aegis Social helps creators and businesses verify, recover, and grow their social media presence across Instagram, WhatsApp, Telegram, Facebook, TikTok, YouTube, X, and Discord — backed by a human specialist team and a transparent case console.",
  keywords: [
    "social media account recovery",
    "account verification guidance",
    "social media support",
    "digital growth services",
    "Instagram account help",
    "account security",
  ],
  openGraph: {
    title: "Aegis Social — Digital Trust Infrastructure for Social Accounts",
    description:
      "Verification guidance, account recovery assistance, and growth services for the platforms you already use.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="min-h-screen bg-ink-950 font-body antialiased">
        {children}
      </body>
    </html>
  );
}
