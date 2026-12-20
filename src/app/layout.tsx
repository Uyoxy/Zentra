import type { Metadata, Viewport } from "next";
import { Syne, Inter } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://github.com/uyoxy/Zentra"),
  applicationName: "Zentra",
  title: {
    default: "Zentra — Innovation Without Limits.",
    template: "%s | Zentra",
  },
  description:
    "Explore accessible learning previews from Zentra — Innovation Without Limits.",
  icons: {
    icon: "/favicon-32x32.svg",
  },
  openGraph: {
    type: "website",
    siteName: "Zentra",
    title: "Zentra — Innovation Without Limits.",
    description:
      "Explore accessible learning previews from Zentra — Innovation Without Limits.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${syne.variable} ${inter.variable} font-body antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
