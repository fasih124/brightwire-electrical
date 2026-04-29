import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Electrician Brighton | Emergency & EV Charger Installation | BrightWire Electrical",
  description:
    "NICEIC approved electrician covering Brighton, Hove and East Sussex. Emergency call outs, fuse box upgrades, EV charger installation and EICR certificates. Call 01273 946 0123.",
  metadataBase: new URL("https://brightwire.co.uk"),
  openGraph: {
    title:
      "Electrician Brighton | Emergency & EV Charger Installation | BrightWire Electrical",
    description:
      "NICEIC approved electrician covering Brighton, Hove and East Sussex. Emergency call outs, fuse box upgrades, EV charger installation and EICR certificates.",
    url: "https://brightwire.co.uk",
    siteName: "BrightWire Electrical",
    locale: "en_GB",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        {/* Preload the CSS chunk to unblock LCP */}
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
