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
  title: "Dinngo Labs — Better Technology, Simpler Finance",
  description:
    "Dinngo Labs builds DeFi infrastructure products including Portus (intent solver), Furucombo (DeFi aggregation), and Protocolink (developer SDK). $11B+ annual volume settled across 30+ countries.",
  openGraph: {
    title: "Dinngo Labs — Better Technology, Simpler Finance",
    description:
      "From mobile payments to blockchain exchanges, from DeFi aggregation to intent solving — every transformation at Dinngo Labs revolves around one belief: better technology makes financial services simpler.",
    url: "https://dinngo.co",
    siteName: "Dinngo Labs",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dinngo Labs",
    description:
      "Better technology, simpler finance. $11B+ annual volume settled.",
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
