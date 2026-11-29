import Script from "next/script";
import { Commissioner, Red_Hat_Display } from "next/font/google";
import { Metadata } from "next";

import "./globals.css";
import Header from "@/components/layout/header";
import { Providers } from "@/lib/providers";
import Footer from "@/components/layout/footer";

const display = Red_Hat_Display({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
  display: "swap",
});

const body = Commissioner({
  subsets: ["latin", "latin-ext"],
  variable: "--font-body",
  display: "swap",
});

const title = "Hong Quan | Project Manager & AI Software Engineer";
const description =
  "A Project Manager and AI-Oriented Software Engineer specializing in scalable systems, AI integration, and technical leadership.";
const url = "https://hongquan.dev";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title,
  description,
  keywords: [
    "Project Manager",
    "AI Engineer",
    "Software Architecture",
    "Backend Engineer",
    ".NET Developer",
    "NestJS Developer",
    "Machine Learning",
  ],
  creator: "Hong Quan",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8F9FA" },
    { media: "(prefers-color-scheme: dark)", color: "#141416" },
  ],
  openGraph: {
    type: "website",
    url,
    title,
    description,
    siteName: title,
    images: [
      {
        url: "/images/avatar.jpg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@hongquan0312",
    images: "/images/avatar.jpg",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
};

const googleAnalyticsId = process.env.GOOGLE_ANALYTICS_ID;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="!scroll-smooth" suppressHydrationWarning>
      {googleAnalyticsId ? (
        <head>
          <Script
            async
            src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`}
          ></Script>
          <Script id="google-anayltics-script">
            {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          
            gtag('config', '${googleAnalyticsId}');
          `}
          </Script>
        </head>
      ) : null}
      <body
        className={`${display.variable} ${body.variable} bg-page font-body text-ink antialiased`}
      >
        <Providers>
          <Header />
          <main className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-8">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
