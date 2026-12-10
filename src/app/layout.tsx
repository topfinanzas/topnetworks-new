import type { Metadata } from "next";
import { Spline_Sans } from "next/font/google";
import "./globals.css";

const splineSans = Spline_Sans({
  variable: "--font-spline-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Top Networks — AI video technology for Latin America",
  description:
    "Our TOP Genius AI turns articles, product pages and series into vertical and short-form video in Spanish and Portuguese for publishers and producers across Latin America.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${splineSans.variable} ${splineSans.className} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
