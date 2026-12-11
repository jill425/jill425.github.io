"use client";

import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageContext";

export function Footer() {
  const { language } = useLanguage();
  const zh = language === "zh";
  return (
    <footer className="footer">
      <div className="wrap">
        <span>
          {zh ? "作者" : "By"} Jill ·{" "}
          {zh ? "行晨數位 Sheen Trail Digital" : "Sheen Trail Digital"} ·{" "}
          <Link href="/experience">{zh ? "經歷" : "Experience"}</Link>
        </span>
        <span>
          <a href="https://github.com/jill425">GitHub</a> ·{" "}
          <a href="/feed.xml">RSS</a>
        </span>
      </div>
    </footer>
  );
}
