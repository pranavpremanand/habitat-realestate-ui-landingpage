import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Habitat | Real Estate in Kerala",
  description:
    "Find apartments and villas in Ernakulam with local real-estate guidance from Habitat Kerala, based in Vyttila.",
  openGraph: {
    title: "Habitat | Real Estate in Kerala",
    description:
      "Explore apartments and villas with local guidance from Kerala.",
    type: "website",
    siteName: "Habitat Kerala",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${outfit.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
