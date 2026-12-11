"use client";

import Link from "next/link";
import { postMeta } from "@/data/postMeta";
import { useLanguage } from "@/i18n/LanguageContext";

export type PostSummary = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  minutes: number;
};

const SKILLS = [
  {
    name: "start",
    zh: "不知道從哪開始就打這個，丟需求、錯誤訊息或「繼續」，它會選下一步。",
    en: "Type this when you don't know where to start. Give it a request, an error or “continue” and it picks the next step.",
  },
  {
    name: "task-plan",
    zh: "把需求、bug、調查開成 task 單，落單前先對照 code 找缺口。",
    en: "Turns a request, bug or investigation into a task, checking it against the code for gaps first.",
  },
  {
    name: "task-dev",
    zh: "做完一張單：切片、收尾審查，再交給隔離的驗收者判定。",
    en: "Finishes one task: slices, a closing review, then a verdict from an isolated acceptance check.",
  },
  {
    name: "task-multi-run",
    zh: "把待辦一張一張派出去做完，可以無人值守跑一整晚。",
    en: "Works through the backlog one task at a time. It can run unattended overnight.",
  },
  {
    name: "code-impact",
    zh: "改到 API、DB schema 或共用模組前，先列出會壞到哪。",
    en: "Before touching an API, DB schema or shared module, lists what would break.",
  },
  {
    name: "rule-enforce",
    zh: "同一種錯出現第二次，就把它改成會自動擋的檢查。",
    en: "When the same mistake shows up twice, turns it into a check that blocks it automatically.",
  },
];

const WORK = [
  {
    kind: { zh: "網站 · 已暫停更新", en: "Website · updates paused" },
    title: { zh: "公民白", en: "Civiclear" },
    text: {
      zh: "政見和市府紀錄並排、每筆附出處。資料目前停在暫停前的版本。",
      en: "Promises next to government records, every entry sourced. The data stops where updates paused.",
    },
    stack: "Python · FastAPI · PostgreSQL · React",
  },
  {
    kind: { zh: "iOS · Android", en: "iOS · Android" },
    title: { zh: "新生兒急救藥物指引", en: "Neonatal Emergency Drug Guide" },
    text: {
      zh: "醫護在急救現場查劑量用的離線工具。",
      en: "An offline dosing reference for medical staff in emergencies.",
    },
    stack: "Flutter · Dart",
  },
  {
    kind: { zh: "原型", en: "Prototype" },
    title: { zh: "redteam", en: "redteam" },
    text: {
      zh: "API 弱點掃描加 LLM 紅隊測試，先用靶機校準。",
      en: "API scanning plus LLM red teaming, calibrated on a vulnerable target.",
    },
    stack: "Node.js · promptfoo · OWASP API",
  },
];

const T = {
  zh: {
    label: "AI 工程 · 測試 · 資安 · 工作流程",
    h1: ["AI 寫得快，", "不代表做完了。"],
    lede: "記錄讓 AI 產出經得起檢查的方法：守門測試、隔離驗收、LLM 安全設計和紅隊測試。每週更新實作和想法。",
    read: "讀最新筆記",
    rss: "訂閱 RSS",
    updated: (d: string, n: number) => `最近更新 ${d} · 共 ${n} 篇`,
    latest: "最新長文",
    min: (m: number) => `${m} 分鐘`,
    notesLabel: "筆記",
    notesTitle: "最近寫的",
    allNotes: "全部筆記",
    skillsTitle: "可以直接拿去用的 Skills",
    skillsLead:
      "一套 Claude Code 工作流 plugin：每個改動都走 task 單，建單、執行、隔離驗收、完成，再自動做下一張。",
    credit: [
      "參考 ",
      "（Lauren Tan）與 ",
      "（Matt Pocock）的做法，依自己的工作方式改寫。出處列在 repo 的 ",
      "。",
    ],
    allSkills: "全部 19 個 skill →",
    workLabel: "作品",
    workTitle: "實作的專案",
    allWork: "全部作品",
    stripTitle: "讀到什麼有想法？",
    stripText: "提問、不同意見，或想一起做點什麼，都歡迎來信。",
    stripBtn: "寫信給我 →",
  },
  en: {
    label: "AI engineering · Testing · Security · Workflow",
    h1: ["Fast isn't the same", "as done."],
    lede: "Notes on making AI output hold up to inspection: gate tests, isolated acceptance, LLM security design and red teaming. Updated weekly. Posts are written in Chinese.",
    read: "Read the latest note",
    rss: "RSS feed",
    updated: (d: string, n: number) => `Last updated ${d} · ${n} posts`,
    latest: "Latest long read",
    min: (m: number) => `${m} min`,
    notesLabel: "Notes",
    notesTitle: "Recent writing",
    allNotes: "All notes",
    skillsTitle: "Skills you can use today",
    skillsLead:
      "A Claude Code workflow plugin: every change goes through a task. Plan it, build it, accept it in isolation, close it, then move to the next one.",
    credit: [
      "Adapted from ",
      " (Lauren Tan) and ",
      " (Matt Pocock), rewritten to fit how I work. Sources are listed in the repo's ",
      ".",
    ],
    allSkills: "All 19 skills →",
    workLabel: "Work",
    workTitle: "Things I built",
    allWork: "All work",
    stripTitle: "Thoughts on something you read?",
    stripText:
      "Questions, disagreements, or an idea to build together. Email is welcome.",
    stripBtn: "Email me →",
  },
};

const fmtDate = (d: string) => d.replaceAll("-", ".");

function Cover({ slug, title }: { slug: string; title: string }) {
  const cover = postMeta[slug]?.cover;
  if (!cover) {
    return (
      <div className="lp-cover" aria-hidden="true">
        <i>{`# ${title}`}</i>
      </div>
    );
  }
  return (
    <div className="lp-cover" aria-hidden="true">
      <span className="lp-cover-file">{cover.file}</span>
      {cover.lines.map((line, i) => {
        const key = `${slug}-${i}`;
        if (/^(\/\/|#|\$)/.test(line)) {
          return (
            <span key={key}>
              <i>{line}</i>
              {"\n"}
            </span>
          );
        }
        return (
          <span key={key}>
            {line.split(/(\*\*[^*]+\*\*)/).map((part, j) =>
              part.startsWith("**") ? (
                // biome-ignore lint/suspicious/noArrayIndexKey: static text
                <b key={j}>{part.slice(2, -2)}</b>
              ) : (
                part
              ),
            )}
            {"\n"}
          </span>
        );
      })}
    </div>
  );
}

export function HomeContent({
  posts,
  total,
}: {
  posts: PostSummary[];
  total: number;
}) {
  const { language } = useLanguage();
  const t = T[language];
  const [featured, ...rest] = posts;
  const cards = rest.slice(0, 3);
  const titleOf = (p: PostSummary) =>
    (language === "en" && postMeta[p.slug]?.enTitle) || p.title.split("：")[0];
  const summaryOf = (p: PostSummary) =>
    postMeta[p.slug]?.summary?.[language] ?? p.excerpt;
  const topicOf = (p: PostSummary) => postMeta[p.slug]?.topic[language];

  return (
    <main className="lp">
      <div className="wrap lp-hero">
        <div>
          <p className="lp-label">{t.label}</p>
          <h1>
            {t.h1[0]}
            <br />
            {t.h1[1]}
          </h1>
          <p className="lp-lede">{t.lede}</p>
          <div className="lp-actions">
            <Link
              className="btn primary"
              href={featured ? `/blog/${featured.slug}` : "/blog"}
            >
              {t.read}
            </Link>
            <a className="btn" href="/feed.xml">
              {t.rss}
            </a>
          </div>
          {featured && (
            <p className="lp-meta-line">
              {t.updated(fmtDate(featured.date), total)}
            </p>
          )}
        </div>
        {featured && (
          <Link className="lp-feature" href={`/blog/${featured.slug}`}>
            <Cover slug={featured.slug} title={featured.title} />
            <div className="lp-feature-body">
              <p className="lp-meta">
                <b>{t.latest}</b>
                {topicOf(featured) ? ` · ${topicOf(featured)}` : ""} ·{" "}
                {t.min(featured.minutes)}
              </p>
              <h3>{titleOf(featured)}</h3>
              <p>{summaryOf(featured)}</p>
            </div>
          </Link>
        )}
      </div>

      {cards.length > 0 && (
        <section className="lp-sec">
          <div className="wrap">
            <div className="lp-head">
              <div>
                <p className="lp-label">{t.notesLabel}</p>
                <h2>{t.notesTitle}</h2>
              </div>
              <Link href="/blog">{t.allNotes}</Link>
            </div>
            <div className="lp-grid">
              {cards.map((p) => (
                <Link key={p.slug} className="lp-card" href={`/blog/${p.slug}`}>
                  <Cover slug={p.slug} title={p.title} />
                  <p className="lp-meta">
                    {topicOf(p) && <b>{topicOf(p)}</b>}
                    {topicOf(p) ? " · " : ""}
                    {fmtDate(p.date)}
                  </p>
                  <h3>{titleOf(p)}</h3>
                  <p>{summaryOf(p)}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="lp-sec soft" id="skills">
        <div className="wrap">
          <div className="lp-head">
            <div>
              <p className="lp-label">Skills</p>
              <h2>{t.skillsTitle}</h2>
            </div>
            <a href="https://github.com/jill425/skills">GitHub repo</a>
          </div>
          <p className="lp-skills-lead">{t.skillsLead}</p>
          <p className="lp-credit">
            {t.credit[0]}
            <a href="https://github.com/cursor/plugins/tree/main/pstack">
              pstack
            </a>
            {t.credit[1]}
            <a href="https://github.com/mattpocock/skills">mattpocock/skills</a>
            {t.credit[2]}
            <a href="https://github.com/jill425/skills/blob/main/THIRD_PARTY_NOTICES.md">
              THIRD_PARTY_NOTICES
            </a>
            {t.credit[3]}
          </p>
          <div className="lp-install">
            <span>$</span> claude plugin marketplace add jill425/skills
            <br />
            <span>$</span> claude plugin install jill425@jill425
          </div>
          <ul className="lp-skills">
            {SKILLS.map((s) => (
              <li key={s.name}>
                <code>/jill425:{s.name}</code>
                <p>{s[language]}</p>
              </li>
            ))}
          </ul>
          <a className="lp-more" href="https://github.com/jill425/skills">
            {t.allSkills}
          </a>
        </div>
      </section>

      <section className="lp-sec">
        <div className="wrap">
          <div className="lp-head">
            <div>
              <p className="lp-label">{t.workLabel}</p>
              <h2>{t.workTitle}</h2>
            </div>
            <Link href="/projects">{t.allWork}</Link>
          </div>
          <div className="lp-work">
            {WORK.map((w) => (
              <div key={w.stack}>
                <small>{w.kind[language]}</small>
                <h3>{w.title[language]}</h3>
                <p>{w.text[language]}</p>
                <code>{w.stack}</code>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-strip">
        <div className="wrap">
          <div>
            <h2>{t.stripTitle}</h2>
            <p>{t.stripText}</p>
          </div>
          <Link className="btn primary" href="/contact">
            {t.stripBtn}
          </Link>
        </div>
      </section>
    </main>
  );
}
