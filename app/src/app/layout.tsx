import type { Metadata } from "next";
import "@/app/globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "💕 For You, Divya Sree | Eternal Blossom & Kawaii Dream",
  description: "A special Valentine's experience crafted with love - featuring interactive memories, wishes, and heartfelt messages.",
  keywords: ["Valentine", "Love", "Divya Sree", "Interactive", "3D Heart"],
  authors: [{ name: "With Love" }],
  openGraph: {
    title: "💕 For You, Divya Sree",
    description: "A special Valentine's experience crafted with love",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Quicksand:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
