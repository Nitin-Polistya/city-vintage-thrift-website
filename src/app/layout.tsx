import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { StructuredData } from "@/components/ui/StructuredData";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/layout/Footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "City Vintage & Thrift LLC | Curated Vintage Fashion in Sheboygan, WI",
    template: "%s | City Vintage & Thrift LLC",
  },
  description:
    "Discover thoughtfully curated vintage clothing, denim, accessories, and one-of-a-kind finds while supporting sustainability and community in downtown Sheboygan, WI.",
  keywords: [
    "City Vintage & Thrift",
    "Sheboygan vintage clothing",
    "vintage fashion Wisconsin",
    "thrift store Sheboygan",
    "sustainable fashion",
    "downtown Sheboygan shopping",
    "pre-loved clothing",
    "upcycled fashion",
    "community free store Sheboygan",
  ],
  authors: [{ name: "City Vintage & Thrift LLC" }, { name: "Nitin Sharma" }],
  creator: "City Vintage & Thrift LLC",
  publisher: "City Vintage & Thrift LLC",
  metadataBase: new URL("https://city-vintage-thrift-website.vercel.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "City Vintage & Thrift LLC | Vintage Style With a Story",
    description:
      "Curated vintage clothing, sustainability, and community programs in downtown Sheboygan, WI. Explore our editorial collection.",
    url: "https://city-vintage-thrift-website.vercel.app",
    siteName: "City Vintage & Thrift LLC",
    images: [
      {
        url: "https://images.unsplash.com/photo-1558769132-cb1aea458e5e?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "City Vintage & Thrift LLC Editorial Fashion Concept",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "City Vintage & Thrift LLC | Curated Vintage Fashion",
    description:
      "Thoughtfully curated secondhand fashion, sustainability, and community programs in downtown Sheboygan.",
    images: [
      "https://images.unsplash.com/photo-1558769132-cb1aea458e5e?auto=format&fit=crop&w=1200&q=80",
    ],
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} scroll-smooth`}
    >
      <head>
        <StructuredData />
      </head>
      <body className="font-sans antialiased bg-[#F4EBDD] text-[#272421] min-h-screen flex flex-col selection:bg-[#B55D3D] selection:text-white">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
