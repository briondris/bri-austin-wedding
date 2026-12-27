import type { Metadata } from "next";
import { Damion, Figtree, Dawning_of_a_New_Day } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import ScrollToTop from "@/components/ScrollToTop";

// Closest free match to Circular, used on the paper invites
const sans = Figtree({
  variable: "--font-sans",
  subsets: ["latin"],
});

// Closest readable match to Ball-Pen, used on the paper invites
const script = Damion({
  variable: "--font-script",
  subsets: ["latin"],
  weight: "400",
});

// Casual pen handwriting, only for the names on the home page photo
const signature = Dawning_of_a_New_Day({
  variable: "--font-signature",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Bri & Austin — July 31, 2027",
  description: "Join us at The Foxglove Farm, Suttons Bay, Michigan",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${script.variable} ${signature.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-cream text-stone-800">
        <ScrollToTop />
        <Nav />
        {children}
      </body>
    </html>
  );
}
