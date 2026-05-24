import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Analytics from "@/components/Analytics";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: {
    default: "Wintrix CarveX | Premium Laser Rock Engraving",
    template: "%s | Wintrix CarveX",
  },
  description:
    "Premium custom laser rock engraving services in Bangalore. Memorial stones, wedding gifts, home decor, corporate awards. Built to Leave a Mark. All-India shipping.",
  keywords:
    "laser engraving, rock engraving, stone engraving, custom gifts, memorial stones, Bangalore, personalized gifts, corporate awards, wedding gifts",
  authors: [{ name: "Mohammed Adnan" }],
  creator: "Wintrix CarveX",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://wintrixcarvex.vercel.app",
    siteName: "Wintrix CarveX",
    title: "Wintrix CarveX | Premium Laser Rock Engraving",
    description:
      "Premium custom laser rock engraving. Memorial stones, wedding gifts, home decor & corporate awards. Built to Leave a Mark.",
    images: [
      {
        url: "/images/logo.png",
        width: 512,
        height: 512,
        alt: "Wintrix CarveX Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wintrix CarveX | Premium Laser Rock Engraving",
    description:
      "Premium custom laser rock engraving. Memorial stones, wedding gifts & more. Built to Leave a Mark.",
    images: ["/images/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  metadataBase: new URL("https://wintrixcarvex.vercel.app"),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Wintrix CarveX",
  description:
    "Premium custom laser rock engraving services. Memorial stones, wedding gifts, home decor, corporate awards.",
  url: "https://wintrixcarvex.vercel.app",
  telephone: "+919844942547",
  email: "muhammedadnan50007@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bangalore",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  founder: {
    "@type": "Person",
    name: "Mohammed Adnan",
  },
  priceRange: "₹999 - ₹5000",
  openingHours: "Mo-Sa 09:00-20:00",
  sameAs: [],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        <Analytics />
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
