import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Fremont Family Dental | Accepting New Patients",
  description:
    "Fremont Family Dental — your trusted family dentist in Fremont, CA. General, cosmetic, orthodontic, pediatric & emergency dental care. Now accepting new patients.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <Script
          src="https://widgets.leadconnectorhq.com/loader.js"
          data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
          data-widget-id="69a9310c84eb2a4eaa4b1b2f"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
