import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Panchphoron | Authentic Bengali Restaurant in Buniadpur",
  description: "Panchphoron is an authentic Bengali restaurant located in Buniadpur, West Bengal. Serving Bengali, Indian, Chinese and Tandoor dishes including special Thali options.",
  openGraph: {
    title: "Panchphoron | Authentic Bengali Restaurant in Buniadpur",
    description: "Authentic Bengali, Indian, Chinese and Tandoor dishes including special Thali options in Buniadpur.",
    url: "https://panchphoron.example.com",
    siteName: "Panchphoron",
    locale: "en_IN",
    type: "website",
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
      className={`${inter.variable} ${playfair.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
      </head>
      <body className="min-h-full flex flex-col font-sans text-foreground bg-background">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
