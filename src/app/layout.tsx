import type { Metadata } from "next";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jill's notes — AI engineering, testing and security",
  description:
    "Notes and tools for making AI output hold up: gate tests, isolated acceptance, LLM security and red teaming.",
  openGraph: {
    title: "Jill's notes",
    description:
      "Notes and tools for making AI output hold up: gate tests, isolated acceptance, LLM security and red teaming.",
    url: "https://jill425.github.io",
    siteName: "Jill's notes",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-6JX1QH3HRY"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-6JX1QH3HRY');
          `}
        </Script>
      </head>
      <body>
        <LanguageProvider>
          <div className="crt" aria-hidden="true" />
          <SiteNav />
          {children}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
