import type { Metadata } from "next";
import localFont from "next/font/local";
import { AppProviders } from "@/components/providers/app-providers";
import { getPortfolioData } from "@/lib/data";
import { getSiteUrl } from "@/lib/env";
import "./globals.css";

const anybody = localFont({
  src: "./fonts/anybody/latin.woff2",
  weight: "100 900",
  variable: "--font-anybody",
  display: "swap",
});

const figtree = localFont({
  src: "./fonts/figtree/latin.woff2",
  weight: "300 900",
  variable: "--font-figtree",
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
      className={`${anybody.variable} ${figtree.variable} dark`}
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
