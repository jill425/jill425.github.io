"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/i18n/LanguageContext";

const TABS = {
  en: [
    { href: "/", label: "Home" },
    { href: "/#services", label: "Services" },
    { href: "/projects", label: "Work" },
    { href: "/experience", label: "Experience" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ],
  zh: [
    { href: "/", label: "首頁" },
    { href: "/#services", label: "服務" },
    { href: "/projects", label: "作品" },
    { href: "/experience", label: "經歷" },
    { href: "/blog", label: "文章" },
    { href: "/contact", label: "聯絡" },
  ],
};

function isActive(pathname: string, href: string): boolean {
  if (href.includes("#")) return false;
  const path = pathname.replace(/\/$/, "") || "/";
  return href === "/"
    ? path === "/"
    : path === href || path.startsWith(`${href}/`);
}

export function SiteNav() {
  const { language, toggleLanguage } = useLanguage();
  const pathname = usePathname();

  return (
    <nav className="nav" aria-label={language === "zh" ? "主選單" : "Main"}>
      <div className="wrap">
        <Link className="logo" href="/">
          <span className="seal" aria-hidden="true">
            J
          </span>
          Jill
        </Link>
        <div className="tabs">
          {TABS[language].map((tab) => (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={isActive(pathname, tab.href) ? "page" : undefined}
            >
              {tab.label}
            </Link>
          ))}
        </div>
        <div className="nav-tools">
          <button type="button" className="tool" onClick={toggleLanguage}>
            {language === "en" ? "中文" : "EN"}
          </button>
        </div>
      </div>
    </nav>
  );
}
