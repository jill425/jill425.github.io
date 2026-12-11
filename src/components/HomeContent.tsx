"use client";

import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageContext";

export type PostSummary = {
  slug: string;
  title: string;
  date: string;
  tags: string[];
};

const STUDIO = { zh: "行晨數位", en: "Sheen Trail Digital" };

const HOME_CONTENT = {
  en: {
    eyebrow: `Jill · Independent engineer · ${STUDIO.en}`,
    status: "Taking projects · open to full-time roles",
    hiring: "Hiring for an AI or backend engineer? See my experience →",
    headline: [
      "AI makes things fast to build.",
      "I make them ",
      "hold up after launch",
      ".",
    ],
    sub: "I help small teams and personal brands use AI to build websites and internal workflows, then guard them with tests and security checks. Planning, launch and upkeep, all handled by the same person.",
    primary: "Talk about your project →",
    secondary: "Read the weekly notes",
    proof: [
      ["3", "products I run myself"],
      ["8+ yrs", "backend & data engineering"],
      ["Weekly", "public work notes"],
    ],
    whyLabel: "Why",
    whyTitle:
      "Building a site now takes an afternoon. The hard part is the six months after.",
    why: [
      "AI tools made getting something built cheap. Spam in your forms, leaked data, one change breaking three other things: none of that went away. It just shows up later.",
      "So I turn the rules into automatic checks. Every change has to pass tests, and every launch gets a security scan first. You get a site, plus the assurance it won't quietly break.",
    ],
    svcLabel: "Services",
    svcNote: "Three ways to work together",
    svcTitle: "Three things you can hire me for",
    services: [
      {
        key: "01 · Websites",
        title: "A website built to be maintained",
        text: "Planning, design and launch, with basic SEO, form protection and an upkeep plan.",
        fit: "For: small shops, personal brands, startups",
        link: { href: "/projects", label: "Case: Civiclear →" },
      },
      {
        key: "02 · Workflows",
        title: "AI and Notion in your daily work",
        text: "Turn repetitive sorting, reporting and handoffs into automated flows, with no new tools for your team to learn.",
        fit: "For: teams of 5–20",
        link: {
          href: "/blog/vibe-coding-harness-notion-github-telegram",
          label: "Read: a Notion × GitHub workflow →",
        },
      },
      {
        key: "03 · Checks",
        title: "Security checks before your AI feature ships",
        text: "Tests for prompt injection, personal-data leaks and API authorization, with a report anyone can read.",
        fit: "For: teams that already built an AI feature",
        link: { href: "/projects", label: "Sample report: redteam →" },
      },
    ],
    workLabel: "Work",
    workNote: "Built and run by me",
    works: [
      [
        "Civiclear",
        "Campaign promises next to real records, every entry sourced, data refreshed daily.",
        "Website · live",
      ],
      [
        "Neonatal Emergency Drug Guide",
        "A dosing reference for medical staff in emergencies, on iOS and Android.",
        "App · live",
      ],
      [
        "QT Garden",
        "A companion app for daily quiet time, on iOS.",
        "App · live",
      ],
    ],
    allWork: "See all work →",
    writingLabel: "Writing",
    writingNote: "Weekly notes every Monday",
    weekly: "Weekly notes",
    weeklyEmpty: "The first weekly note is on its way.",
    articles: "Long reads",
    allPosts: "All posts →",
    nextLabel: "Next step",
    nextTitle: "Have a site or workflow in mind? Let's talk for 30 minutes.",
    nextText:
      "Tell me what you're trying to solve. I'll reply with an approach, a timeline and a rough cost, and I'll say so if I'm not the right fit.",
    nextPrimary: "Get in touch →",
    nextSecondary: "Code on GitHub",
  },
  zh: {
    eyebrow: `Jill · 獨立工程師 · ${STUDIO.zh} ${STUDIO.en}`,
    status: "接案中 · 也在找全職工作",
    hiring: "正在找 AI／後端工程師？看我的經歷 →",
    headline: ["AI 讓東西做得很快。", "我讓它", "上線之後不出事", "。"],
    sub: "我幫小團隊和個人品牌，用 AI 把網站與內部流程做出來，再用測試和資安檢查把關。從規劃、上線到維護，都由同一個人負責。",
    primary: "聊聊你的專案 →",
    secondary: "讀每週工作週記",
    proof: [
      ["3", "個自己營運中的產品"],
      ["8 年+", "後端與資料工程"],
      ["每週", "公開工作紀錄"],
    ],
    whyLabel: "為什麼",
    whyTitle: "現在做一個網站只要一個下午，難的是之後半年。",
    why: [
      "AI 工具讓「做出來」變得很便宜，但表單被灌垃圾、資料外洩、改一個地方壞三個地方，這些問題不會因此消失，只會晚一點才出現。",
      "我的做法是把規則寫成自動檢查：每次改動都要先通過測試，上線前跑一輪資安掃描。你拿到的不只是一個網站，還有它不會悄悄壞掉的保證。",
    ],
    svcLabel: "服務",
    svcNote: "三種合作方式",
    svcTitle: "你可以找我做這三件事",
    services: [
      {
        key: "01 · 網站",
        title: "從零架一個好維護的網站",
        text: "規劃、設計、上線，附基本 SEO、表單防護與之後的維護方案。",
        fit: "適合：小店、個人品牌、新創",
        link: { href: "/projects", label: "案例：公民白 →" },
      },
      {
        key: "02 · 流程",
        title: "把 AI 和 Notion 接進日常工作",
        text: "把重複的整理、回報、交接做成自動流程，團隊不用學新工具。",
        fit: "適合：5–20 人的小團隊",
        link: {
          href: "/blog/vibe-coding-harness-notion-github-telegram",
          label: "文章：Notion × GitHub 開發流程 →",
        },
      },
      {
        key: "03 · 檢查",
        title: "AI 應用上線前的安全檢查",
        text: "測 prompt injection、個資外洩與 API 越權，交一份看得懂的報告。",
        fit: "適合：已經做出 AI 功能的團隊",
        link: { href: "/projects", label: "範例報告：redteam →" },
      },
    ],
    workLabel: "作品",
    workNote: "自己做、自己營運",
    works: [
      [
        "公民白",
        "政見和實際紀錄並排、每筆附出處，資料每天自動更新。",
        "網站 · 營運中",
      ],
      [
        "新生兒急救藥物指引",
        "醫護在急救現場查劑量用的工具，iOS、Android 已上架。",
        "App · 營運中",
      ],
      ["靈修花園", "陪伴每日靈修的 App，iOS 已上架。", "App · 營運中"],
    ],
    allWork: "看全部作品 →",
    writingLabel: "寫作",
    writingNote: "週記每週一更新",
    weekly: "最近的週記",
    weeklyEmpty: "第一篇週記準備中。",
    articles: "長文",
    allPosts: "全部文章 →",
    nextLabel: "下一步",
    nextTitle: "有個想做的網站或流程？先聊 30 分鐘。",
    nextText:
      "說說你想解決什麼，我會回你做法、時程和大概的費用。不適合的話我也會直說。",
    nextPrimary: "聯絡我 →",
    nextSecondary: "GitHub 上的程式碼",
  },
};

function PostList({ items, empty }: { items: PostSummary[]; empty?: string }) {
  if (items.length === 0) return <p className="lp-empty">{empty}</p>;
  return (
    <ol className="lp-posts">
      {items.map((post) => (
        <li key={post.slug}>
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
          <small>
            {post.date.replaceAll("-", ".")}
            {post.tags[0] ? ` · ${post.tags[0]}` : ""}
          </small>
        </li>
      ))}
    </ol>
  );
}

export function HomeContent({
  weekly,
  articles,
}: {
  weekly: PostSummary[];
  articles: PostSummary[];
}) {
  const { language } = useLanguage();
  const c = HOME_CONTENT[language];
  const [h1a, h1b, h1mark, h1end] = c.headline;

  return (
    <main className="lp">
      <header className="lp-hero">
        <div className="wrap">
          <p className="lp-eyebrow">
            {c.eyebrow} · <b>{c.status}</b>
          </p>
          <h1>
            {h1a}
            <br />
            {h1b}
            <span>{h1mark}</span>
            {h1end}
          </h1>
          <p className="lp-sub">{c.sub}</p>
          <div className="lp-cta">
            <Link className="btn primary" href="/contact">
              {c.primary}
            </Link>
            <Link className="btn" href="/blog">
              {c.secondary}
            </Link>
          </div>
          <Link className="lp-hiring" href="/experience">
            {c.hiring}
          </Link>
          <div className="lp-proof">
            {c.proof.map(([value, label]) => (
              <span key={label}>
                <b>{value}</b> {label}
              </span>
            ))}
          </div>
        </div>
      </header>

      <section className="wrap lp-row">
        <div className="lp-label">
          <b>{c.whyLabel}</b>
        </div>
        <div className="lp-argue">
          <h2>{c.whyTitle}</h2>
          {c.why.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </section>

      <section className="wrap lp-row" id="services">
        <div className="lp-label">
          <b>{c.svcLabel}</b>
          {c.svcNote}
        </div>
        <div>
          <h2 className="lp-h2">{c.svcTitle}</h2>
          <div className="lp-svc">
            {c.services.map((s) => (
              <div className="lp-svc-item" key={s.key}>
                <span className="lp-key">{s.key}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <p className="lp-fit">{s.fit}</p>
                <Link href={s.link.href}>{s.link.label}</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap lp-row">
        <div className="lp-label">
          <b>{c.workLabel}</b>
          {c.workNote}
        </div>
        <div>
          <ol className="lp-works">
            {c.works.map(([title, text, meta], i) => (
              <li key={title}>
                <span className="lp-n">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <strong>{title}</strong>
                  <p>{text}</p>
                </div>
                <span className="lp-meta">{meta}</span>
              </li>
            ))}
          </ol>
          <Link className="lp-more" href="/projects">
            {c.allWork}
          </Link>
        </div>
      </section>

      <section className="wrap lp-row">
        <div className="lp-label">
          <b>{c.writingLabel}</b>
          {c.writingNote}
        </div>
        <div>
          <div className="lp-writing">
            <div>
              <h3>{c.weekly}</h3>
              <PostList items={weekly} empty={c.weeklyEmpty} />
            </div>
            <div>
              <h3>{c.articles}</h3>
              <PostList items={articles} />
            </div>
          </div>
          <Link className="lp-more" href="/blog">
            {c.allPosts}
          </Link>
        </div>
      </section>

      <section className="wrap lp-closing">
        <p className="lp-eyebrow">{c.nextLabel}</p>
        <h2>{c.nextTitle}</h2>
        <p>{c.nextText}</p>
        <div className="lp-cta">
          <Link className="btn primary" href="/contact">
            {c.nextPrimary}
          </Link>
          <a className="btn" href="https://github.com/jill425">
            {c.nextSecondary}
          </a>
        </div>
      </section>
    </main>
  );
}
