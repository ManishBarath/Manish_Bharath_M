import type { Metadata } from "next";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScroll";
import { StarsBackground } from "@/components/StarsBackground";

export const metadata: Metadata = {
  title: "Manish Bharath | Software Engineer",
  description:
    "Portfolio of Manish Bharath M — Software Engineer, Microsoft Intern, full-stack builder, and competitive programmer.",
  keywords: [
    "Manish Bharath",
    "Software Engineer",
    "Portfolio",
    "Microsoft",
    "Full Stack Developer",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen relative">
        <StarsBackground />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
