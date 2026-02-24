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
  title: "Dinngo Labs — Rebuilding Finance with Better Infrastructure",
  description:
    "Dinngo Labs builds financial infrastructure products including Portus (intent solver), Furucombo (DeFi composability), and Protocolink (developer SDK). $11B+ volume settled.",
  openGraph: {
    title: "Dinngo Labs — Rebuilding Finance with Better Infrastructure",
    description:
      "We build the rails that move money faster — from composable strategies to intent-based execution, powering the next generation of financial infrastructure.",
    url: "https://dinngo.co",
    siteName: "Dinngo Labs",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dinngo Labs",
    description:
      "Rebuilding finance with better infrastructure. $11B+ volume settled.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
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
