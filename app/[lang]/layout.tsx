import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/theme-provider";
import { siteConfig } from "@/config/site";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/auth/options";
import Providers from "@/components/Shared/Providers";
import RouteChanging from "@/components/Shared/RouteChanging";
import { Locale } from "./dictionaries";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  // ... rest of your metadata
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    type: "website",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [{ url: siteConfig.ogImage }],
  },
  // ...
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: Locale }> | { lang: Locale };
}) {
  const session = await getServerSession(authOptions as any);
  const { lang } = "then" in params ? await params : params;

  // Determine direction based on language
  const direction = lang === "ar" ? "rtl" : "ltr";

  return (
    <html
      lang={lang}
      dir={direction}
      className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/x-icon" href="/fav.svg"></link>
        <link
          rel="icon"
          type="image/x-icon"
          href={process.env.NEXT_PUBLIC_FAVICON}></link>
      </head>
      <body className="bg-background">
        <Providers session={session}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange>
            <RouteChanging>{children}</RouteChanging>
          </ThemeProvider>
          {process.env.NODE_ENV === "production" && <Analytics />}
        </Providers>
      </body>
    </html>
  );
}
