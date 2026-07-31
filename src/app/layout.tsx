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
    default: "City Vintage & Thrift LLC | Unofficial Website Concept",
    template: "%s | City Vintage & Thrift LLC Concept",
  },
  description:
    "An unofficial demonstration website concept for City Vintage & Thrift LLC in Sheboygan, WI. Showcasing secondhand fashion inspiration, sustainability, and community initiatives.",
  keywords: [
    "City Vintage & Thrift",
    "Sheboygan vintage fashion concept",
    "downtown Sheboygan secondhand",
    "vintage clothing inspiration",
    "sustainable fashion Sheboygan",
  ],
  authors: [{ name: "Nitin Sharma" }],
  creator: "Nitin Sharma",
  metadataBase: new URL("https://city-vintage-thrift-website.vercel.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "City Vintage & Thrift LLC | Website Concept by Nitin Sharma",
    description:
      "Unofficial demo concept for City Vintage & Thrift LLC in downtown Sheboygan, WI. Showcasing curated vintage fashion, sustainability, and community support concepts.",
    url: "https://city-vintage-thrift-website.vercel.app",
    siteName: "City Vintage & Thrift LLC Concept",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "City Vintage & Thrift LLC Demonstration Concept",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "City Vintage & Thrift LLC | Website Concept",
    description:
      "Demonstration website concept showcasing secondhand fashion inspiration in downtown Sheboygan.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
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
