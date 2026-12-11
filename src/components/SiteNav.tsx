"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/i18n/LanguageContext";

const TABS = {
  en: [
    { href: "/", label: "Home" },
    { href: "/blog", label: "Notes" },
    { href: "/#skills", label: "Skills" },
    { href: "/projects", label: "Projects" },
  ],
  zh: [
    { href: "/", label: "首頁" },
    { href: "/blog", label: "筆記" },
    { href: "/#skills", label: "Skills" },
    { href: "/projects", label: "專案" },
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
          Jill<span>.notes</span>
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
          <a className="nav-cta" href="/feed.xml">
            {language === "zh" ? "訂閱" : "Subscribe"}
          </a>
        </div>
      </div>
    </nav>
  );
}
