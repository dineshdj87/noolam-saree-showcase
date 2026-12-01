import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  Oswald,
  Cormorant_Garamond,
} from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
});

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-condensed",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "NOOLAM · Kanchipuram Silk — Woven for the Divine",
  description:
    "NOOLAM brings the temple looms of Kanchipuram home: Kanjivaram silk in heritage colours, bordered in real zari and finished by hand.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${oswald.variable} ${cormorant.variable}`}
    >
      <body className="antialiased selection:bg-[#731222] selection:text-white">
        {children}
      </body>
    </html>
  );
}
