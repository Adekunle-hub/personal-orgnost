import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";

import "./globals.css";

import StoreProvider from "@/store/store-provider";
import AuthLoader from "@/components/auth-loader";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Orbgnost - Environmental Management System",
  description: "Comprehensive environmental management and compliance system",
};

export const viewport: Viewport = {
  themeColor: "#faaf3b",
  userScalable: true,
  initialScale: 1,
  width: "device-width",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased bg-background text-foreground">
        <StoreProvider>
          <AuthLoader>{children}</AuthLoader>
        </StoreProvider>
      </body>
    </html>
  );
}
