import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "For Truchuu Baby ♡ | A Little Forever",
  description: "A little world, made with love by Sandeep for Truchuu Baby.",
  applicationName: "A Little Forever",
  robots: {
    index: false,
    follow: false
  },
  appleWebApp: {
    capable: true,
    title: "For Truchuu",
    statusBarStyle: "default"
  }
};

export const viewport: Viewport = {
  themeColor: "#fff9f6",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
