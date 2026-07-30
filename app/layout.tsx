import React, { use } from 'react';
import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/providers/theme-provider";
import Nav from "@/components/common/nav";
import Footer from "@/components/common/footer";
import { BRAND } from "@/lib/brand";
import { Toaster } from "@/components/ui/sonner";
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />

      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Nav />
          <main>{children}</main>
          <Footer />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}

export const metadata: Metadata = {
  title: BRAND.name,
  description:
    "Find the latest desktops, gaming PCs, laptops, and computer accessories at competitive prices. We offer high-quality products from trusted brands, fast delivery, secure payments, and reliable customer support to help you choose the perfect PC for work, gaming, or everyday use.",
};
