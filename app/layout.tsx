import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Suman Mondal — AI/ML & Full-Stack Developer",
  description:
    "Portfolio of Suman Mondal, a B.Tech CSE student at KIIT with a 9.02 CGPA. Building AI-powered full-stack products — from Agrimate to Zero Hunger.",
  keywords: ["Suman Mondal", "KIIT", "Full-Stack Developer", "AI/ML", "Portfolio", "React", "Next.js"],
  authors: [{ name: "Suman Mondal" }],
  openGraph: {
    title: "Suman Mondal — AI/ML & Full-Stack Developer",
    description: "Portfolio of Suman Mondal — AI/ML and Full-Stack Developer at KIIT.",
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
      className={`${spaceGrotesk.variable} ${inter.variable}`}
      style={{ fontFamily: "var(--font-inter, sans-serif)" }}
    >
      <body className="min-h-screen overflow-x-hidden" style={{ background: "#050505" }}>
        {children}
      </body>
    </html>
  );
}
