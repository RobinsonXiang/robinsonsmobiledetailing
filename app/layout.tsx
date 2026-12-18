import type { Metadata, Viewport } from "next";
import { Antonio, Instrument_Sans } from "next/font/google";
import MobileActionBar from "./components/MobileActionBar";
import "./globals.css";

const headline = Antonio({
  variable: "--font-headline",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const body = Instrument_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Robinson's Mobile Detailing | Mobile Car Detailing in San Jose & the Bay Area",
    template: "%s | Robinson's Mobile Detailing",
  },
  description:
    "Professional mobile car detailing in San Jose & the Bay Area. Interior, exterior, paint correction, and ceramic coating. We come to you. Call (408) 333-2639.",
  icons: {
    icon: [
      { url: "/RMD%20logo.png", sizes: "32x32", type: "image/png" },
      { url: "/RMD%20logo.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/RMD%20logo.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0d11",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${headline.variable} ${body.variable}`}>
      <body>
        {children}
        <MobileActionBar />
      </body>
    </html>
  );
}
