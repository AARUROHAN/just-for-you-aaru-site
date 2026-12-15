import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Just for You, Aaru ♡",
  description: "A tiny little world, made with all of Rohan's love for Aaru.",
  applicationName: "Just for You, Aaru",
  robots: {
    index: false,
    follow: false
  },
  appleWebApp: {
    capable: true,
    title: "For Aaru",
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
