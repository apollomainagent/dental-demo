import type { Metadata } from "next";
import { Inter } from "next/font/google";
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
      <body className={inter.className}>{children}</body>
    </html>
  );
}
