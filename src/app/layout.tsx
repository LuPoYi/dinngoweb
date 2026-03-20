import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dinngo.co"),
  title: "Dinngo Labs — Better Technology, Simpler Finance",
  description:
    "Dinngo Labs builds DeFi infrastructure products including Portus (intent solver), Furucombo (DeFi aggregation), and Protocolink (developer SDK). $11B+ annual volume settled across 30+ countries.",
  openGraph: {
    title: "Dinngo Labs — Better Technology, Simpler Finance",
    description:
      "We build the rails that move money faster — from composable strategies to intent-based execution, our products power the next generation of financial infrastructure.",
    url: "https://dinngo.co",
    siteName: "Dinngo Labs",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 4000,
        height: 2500,
        alt: "Dinngo Labs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dinngo Labs",
    description:
      "Better technology, simpler finance. $11B+ annual volume settled.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon-128x128.png", sizes: "128x128", type: "image/png" },
      { url: "/favicon-256x256.png", sizes: "256x256", type: "image/png" },
      { url: "/favicon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||(t==null&&window.matchMedia("(prefers-color-scheme:dark)").matches)){document.documentElement.classList.add("dark")}}catch(e){}})()`,
          }}
        />
      </head>
      <body className={`${geistMono.variable} font-mono antialiased`}>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
