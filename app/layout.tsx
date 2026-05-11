import type { Metadata } from "next";
import { Orbitron, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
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
      className={`${orbitron.variable} ${inter.variable} ${jetBrainsMono.variable}`}
    >
      <body className="min-h-screen overflow-x-hidden" style={{ background: "#020409" }}>
        {/* Scanlines overlay */}
        <div className="scanlines" />
        {children}
      </body>
    </html>
  );
}
