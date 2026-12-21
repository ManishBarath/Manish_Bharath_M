import type { Metadata } from "next";
import "./globals.css";
import "./scenes.css";
import "./motion.css";

export const metadata: Metadata = {
  title: "Manish Bharath | Software Engineer",
  description:
    "Manish Bharath is a software engineer in Chennai. Explore his work on Microsoft Edge Copilot, Kitrex gear rentals and interview software.",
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
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
