
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  icons: {
  icon: "/icon.png",
},
  title: "Abhiram Gollapalli | Software Developer",
  description:
    "Explore the portfolio of Abhiram Gollapalli, a Software Developer interested in Python, SQL, Backend Development and Generative AI.",
  authors: [{ name: "Abhiram Gollapalli" }],
  keywords: [
    "Abhiram Gollapalli",
    "Software Developer",
    "Python Developer",
    "SQL",
    "Backend Development",
    "Generative AI",
    "Portfolio",
  ],
  openGraph: {
    title: "Abhiram Gollapalli | Software Developer",
    description:
      "Personal portfolio showcasing software development projects, technical skills and experience.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
