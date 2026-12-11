import type { Metadata } from "next";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jill.notes — AI 寫得快，不代表做完了",
  description:
    "記錄讓 AI 產出經得起檢查的方法：守門測試、隔離驗收、LLM 安全設計和紅隊測試。",
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
  openGraph: {
    title: "Jill.notes",
    description: "AI 寫得快，不代表做完了。測試、資安與 AI 工作流程的實作筆記。",
    url: "https://jill425.github.io",
    siteName: "Jill.notes",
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
