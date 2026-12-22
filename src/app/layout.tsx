import type { Metadata } from "next";
import "./globals.css";
import "./scenes.css";
import "./motion.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.manishbharath.me"),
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
  openGraph: {
    siteName: "Manish Bharath",
    title: "Manish Bharath | Software Engineer",
    description: "Explore Manish Bharath's software engineering work and projects.",
    url: "/",
    type: "website",
    images: [{ url: "/social-preview-v4.png", width: 1200, height: 630, alt: "Manish Bharath, Software Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Manish Bharath | Software Engineer",
    description: "Explore Manish Bharath's software engineering work and projects.",
    images: ["/social-preview-v4.png"],
  },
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
