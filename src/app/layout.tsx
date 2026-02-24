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
  title: "Dinngo Labs — Building the Infrastructure Layer for DeFi",
  description:
    "Dinngo Labs builds DeFi infrastructure products including Portus (intent solver), Furucombo (DeFi composability), and Protocolink (developer SDK). $11B+ volume settled.",
  openGraph: {
    title: "Dinngo Labs — Building the Infrastructure Layer for DeFi",
    description:
      "From composable strategies to intent-based execution, we ship products that power the next generation of decentralized finance.",
    url: "https://dinngo.co",
    siteName: "Dinngo Labs",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dinngo Labs",
    description:
      "Building the infrastructure layer for DeFi. $11B+ volume settled.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistMono.variable} font-mono antialiased`}>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
