import type { Metadata } from "next";
import { Space_Grotesk, Inter, Geist_Mono } from "next/font/google";
import { AppProviders } from "@/components/providers/app-providers";
import { getPortfolioData } from "@/lib/data";
import { getSiteUrl } from "@/lib/env";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { settings, profile } = await getPortfolioData();
  const siteUrl = settings.canonicalUrl || getSiteUrl();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: settings.siteTitleEn,
      template: `%s | ${profile.fullName}`,
    },
    description: settings.metaDescriptionEn,
    keywords: settings.keywordsEn.split(",").map((k) => k.trim()).filter(Boolean),
    authors: [{ name: profile.fullName }],
    creator: profile.fullName,
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      url: siteUrl,
      title: settings.siteTitleEn,
      description: settings.metaDescriptionEn,
      siteName: profile.fullName,
      ...(settings.ogImageUrl ? { images: [{ url: settings.ogImageUrl }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: settings.siteTitleEn,
      description: settings.metaDescriptionEn,
      ...(settings.ogImageUrl ? { images: [settings.ogImageUrl] } : {}),
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

const themeBootScript = `
(function() {
  try {
    var saved = localStorage.getItem('portfolio_theme') || 'dark';
    var resolved = saved === 'system'
      ? (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark')
      : saved;
    var root = document.documentElement;
    root.classList.remove('dark', 'light');
    root.classList.add(resolved === 'light' ? 'light' : 'dark');
    var loc = localStorage.getItem('portfolio_locale');
    if (loc === 'id' || loc === 'en') {
      root.lang = loc;
    }
  } catch (e) {}
})();
`;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { settings } = await getPortfolioData();

  return (
    <html
      lang={settings.defaultLocale || "en"}
      className={`${spaceGrotesk.variable} ${inter.variable} ${geistMono.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body className="antialiased">
        <AppProviders
          initialLocale={settings.defaultLocale}
          initialTheme={settings.defaultTheme}
        >
          {children}
        </AppProviders>
      </body>
    </html>
  );
}
