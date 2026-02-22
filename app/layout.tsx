import type { Metadata } from "next";
import { Inter, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Muhammad Khizar — Full Stack Developer",
    template: "%s | Muhammad Khizar",
  },
  description:
    "Muhammad Khizar — Full Stack Developer building end-to-end web applications and scalable software solutions.",
  keywords: [
    "Muhammad Khizar",
    "Full Stack Developer",
    "Web Developer",
    "Software Engineer",
    "React",
    "Next.js",
    "Django",
    "Python",
  ],
  authors: [{ name: "Muhammad Khizar", url: "https://khizar.site" }],
  creator: "Muhammad Khizar",
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://khizar.site",
    title: "Muhammad Khizar — Full Stack Developer",
    description:
      "Full Stack Developer building end-to-end web applications and scalable software solutions.",
    siteName: "Muhammad Khizar Portfolio",
    images: [
      {
        url: "/portfolio-og-image.png", // You can replace this with a real screenshot of your site placed in the public folder
        width: 1200,
        height: 630,
        alt: "Muhammad Khizar — Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Khizar — Full Stack Developer",
    description:
      "Full Stack Developer building end-to-end web applications and scalable software solutions.",
    images: ["/portfolio-og-image.png"],
  },
  alternates: {
    canonical: "https://khizar.site",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground selection:bg-primary/30 selection:text-white`}
        suppressHydrationWarning
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
