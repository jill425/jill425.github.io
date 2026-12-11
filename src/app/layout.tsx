import type { Metadata } from "next";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jill · 行晨數位 — AI 讓東西做得快，我讓它上線之後不出事",
  description:
    "Jill（行晨數位 Sheen Trail Digital）幫小團隊用 AI 做網站與工作流程，並用測試和資安檢查把關。",
  openGraph: {
    title: "Jill · 行晨數位 Sheen Trail Digital",
    description: "網站、AI 工作流程與上線前的安全檢查。",
    url: "https://jill425.github.io",
    siteName: "Jill · 行晨數位",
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
          <SiteNav />
          {children}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
