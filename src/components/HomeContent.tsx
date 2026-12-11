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
    eyebrow: `Jill · Engineer · ${STUDIO.en}`,
    headline: [
      "AI makes things fast to build.",
      "I make them ",
      "hold up after launch",
      ".",
    ],
    sub: "I'm Jill. I build websites, AI workflows and small products at my studio, and I keep thinking about how to tell whether what AI produced actually holds up. This is where I write down what I think, learn and build each week.",
    primary: "Read the weekly notes →",
    secondary: "Say hello",
    proof: [
      ["3", "products I run myself"],
      ["8+ yrs", "backend & data engineering"],
      ["Weekly", "public work notes"],
    ],
    whyLabel: "Why",
    whyTitle:
      "Building a site now takes an afternoon. The hard part is the six months after.",
    why: [
      "AI tools made getting something built cheap. Spam in forms, leaked data, one change breaking three other things: none of that went away. It just shows up later.",
      "My answer so far is to turn rules into automatic checks: every change passes tests, every launch gets a security scan. I'm still refining it, and the weekly notes record how that goes.",
    ],
    svcLabel: "Working on",
    svcNote: "What I spend my time on",
    svcTitle: "Three things I keep coming back to",
    services: [
      {
        key: "01 · Websites",
        title: "Websites that stay maintainable",
        text: "How to build a site that is still easy to change a year later, from planning to upkeep.",
        link: { href: "/projects", label: "Case: Civiclear →" },
      },
      {
        key: "02 · Workflows",
        title: "AI and Notion in your daily work",
        text: "Turning repetitive sorting, reporting and handoffs into automated flows, using tools people already have.",
        link: {
          href: "/blog/vibe-coding-harness-notion-github-telegram",
          label: "Read: a Notion × GitHub workflow →",
        },
      },
      {
        key: "03 · Checks",
        title: "Security checks for AI features",
        text: "Learning to test for prompt injection, personal-data leaks and API authorization, and writing up what I find.",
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
    nextLabel: "Say hello",
    nextTitle: "Thoughts on something you read here? I'd like to hear them.",
    nextText:
      "Questions, disagreements, or an idea to build together, my inbox is open.",
    nextPrimary: "Write to me →",
    nextSecondary: "Code on GitHub",
  },
  zh: {
    eyebrow: `Jill · 工程師 · ${STUDIO.zh} ${STUDIO.en}`,
    headline: ["AI 讓東西做得很快。", "我讓它", "上線之後不出事", "。"],
    sub: "我是 Jill，在自己的工作室做網站、AI 工作流程和一些小產品，一直在想怎麼確認 AI 做出來的東西真的靠得住。這裡記錄我每週在想什麼、學了什麼、做了什麼。",
    primary: "讀週記 →",
    secondary: "寫信打個招呼",
    proof: [
      ["3", "個自己營運中的產品"],
      ["8 年+", "後端與資料工程"],
      ["每週", "公開工作紀錄"],
    ],
    whyLabel: "為什麼",
    whyTitle: "現在做一個網站只要一個下午，難的是之後半年。",
    why: [
      "AI 工具讓「做出來」變得很便宜，但表單被灌垃圾、資料外洩、改一個地方壞三個地方，這些問題不會因此消失，只會晚一點才出現。",
      "我目前的答案是把規則寫成自動檢查：每次改動都要先通過測試，上線前跑一輪資安掃描。這套做法還在調整，週記會記下過程。",
    ],
    svcLabel: "在做的事",
    svcNote: "最近花最多時間的",
    svcTitle: "我一直在琢磨的三件事",
    services: [
      {
        key: "01 · 網站",
        title: "做一個一年後還好改的網站",
        text: "從規劃到維護，怎麼讓網站上線之後還容易修改、不容易出事。",
        link: { href: "/projects", label: "案例：公民白 →" },
      },
      {
        key: "02 · 流程",
        title: "把 AI 和 Notion 接進日常工作",
        text: "把重複的整理、回報、交接做成自動流程，盡量用大家已經在用的工具。",
        link: {
          href: "/blog/vibe-coding-harness-notion-github-telegram",
          label: "文章：Notion × GitHub 開發流程 →",
        },
      },
      {
        key: "03 · 檢查",
        title: "AI 功能的安全檢查",
        text: "學著測 prompt injection、個資外洩與 API 越權，再把結果寫下來。",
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
    nextLabel: "打個招呼",
    nextTitle: "讀到什麼有想法，歡迎跟我聊聊。",
    nextText: "提問、不同意見，或想一起做點什麼，都歡迎來信。",
    nextPrimary: "寫信給我 →",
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
          <p className="lp-eyebrow">{c.eyebrow}</p>
          <h1>
            {h1a}
            <br />
            {h1b}
            <span>{h1mark}</span>
            {h1end}
          </h1>
          <p className="lp-sub">{c.sub}</p>
          <div className="lp-cta">
            <Link className="btn primary" href="/blog">
              {c.primary}
            </Link>
            <Link className="btn" href="/contact">
              {c.secondary}
            </Link>
          </div>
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
