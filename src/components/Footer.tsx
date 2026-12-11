"use client";

import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageContext";

const FOOTER = {
  en: { experience: "Experience", contact: "Contact" },
  zh: { experience: "經歷", contact: "聯絡" },
};

export function Footer() {
  const { language } = useLanguage();
  const content = FOOTER[language];
  return (
    <footer className="footer">
      <div className="wrap">
        © {new Date().getFullYear()} Jill ·{" "}
        <Link href="/experience">{content.experience}</Link> ·{" "}
        <Link href="/contact">{content.contact}</Link> ·{" "}
        <a href="https://github.com/jill425">GitHub</a>
      </div>
    </footer>
  );
}
