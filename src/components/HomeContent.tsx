"use client";

import Link from "next/link";
import { HeroRain } from "@/components/HeroRain";
import { useLanguage } from "@/i18n/LanguageContext";

export type PostSummary = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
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

const HOME_CONTENT = {
  en: {
    topics: "AI engineering · Testing · Security · Workflow",
    lede: "Getting AI to write fast is easy. Making its output hold up is the hard part. These are notes and tools for that: gate tests, isolated acceptance, LLM security and red teaming. Posts are written in Chinese.",
    latest: "Latest posts",
    all: (n: number) => `All ${n} posts →`,
    skillsTitle: "Skills you can use",
    skillsLead:
      "A Claude Code workflow plugin: every change goes through a task. Plan it, build it, accept it in isolation, close it, then move on to the next one.",
    credit: [
      "Adapted from ",
      " (Lauren Tan) and ",
      " (Matt Pocock), rewritten to fit how I work. Sources are in the repo's ",
      ".",
    ],
    allSkills: "All 19 skills on GitHub →",
  },
  zh: {
    topics: "AI 工程 · 測試 · 資安 · 工作流程",
    lede: "讓 AI 寫得快不難，難的是讓它的產出經得起檢查。這裡分享相關的筆記和工具：守門測試、隔離驗收、LLM 安全設計和紅隊測試。",
    latest: "最新文章",
    all: (n: number) => `全部 ${n} 篇 →`,
    skillsTitle: "可以直接拿去用的 Skills",
    skillsLead:
      "一套 Claude Code 工作流 plugin：每個改動都走 task 單，建單、執行、隔離驗收、完成，再自動做下一張。",
    credit: [
      "參考 ",
      "（Lauren Tan）與 ",
      "（Matt Pocock）的做法，依自己的工作方式改寫。出處列在 repo 的 ",
      "。",
    ],
    allSkills: "GitHub 上的全部 19 個 skill →",
  },
};

const REPO = "https://github.com/jill425/skills";

export function HomeContent({
  posts,
  postCount,
}: {
  posts: PostSummary[];
  postCount: number;
}) {
  const { language } = useLanguage();
  const content = HOME_CONTENT[language];

  return (
    <main>
      <header className="hero">
        <HeroRain />
        <div className="wrap">
          <p className="prompt-line">~/notes $ cat README.md</p>
          <h1 className="name">
            NOTES
            <span className="cursor" aria-hidden="true" />
          </h1>
          <p className="role">{content.topics}</p>
          <p className="lede">{content.lede}</p>
        </div>
      </header>

      <section className="block">
        <div className="wrap">
          <p className="eyebrow">~/ ls -t blog</p>
          <h2>{content.latest}</h2>
          <div className="posts">
            {posts.map((post) => (
              <Link
                className="post"
                href={`/blog/${post.slug}`}
                key={post.slug}
              >
                <time dateTime={post.date}>{post.date}</time>
                <div>
                  <strong>{post.title}</strong>
                  <p>{post.excerpt}</p>
                  <div className="post-meta">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <Link className="more-link" href="/blog">
            {content.all(postCount)}
          </Link>
        </div>
      </section>

      <section className="block" id="skills">
        <div className="wrap">
          <p className="eyebrow">~/ skills</p>
          <h2>{content.skillsTitle}</h2>
          <p className="sub">
            {content.skillsLead}
            <br />
            {content.credit[0]}
            <a href="https://github.com/cursor/plugins/tree/main/pstack">
              pstack
            </a>
            {content.credit[1]}
            <a href="https://github.com/mattpocock/skills">mattpocock/skills</a>
            {content.credit[2]}
            <a href={`${REPO}/blob/main/THIRD_PARTY_NOTICES.md`}>
              THIRD_PARTY_NOTICES
            </a>
            {content.credit[3]}
          </p>
          <pre className="install">
            {
              "$ claude plugin marketplace add jill425/skills\n$ claude plugin install jill425@jill425"
            }
          </pre>
          <div className="doors three">
            {SKILLS.map((skill) => (
              <a
                className="door"
                href={`${REPO}/tree/main/skills/${skill.name}`}
                key={skill.name}
              >
                <strong>/jill425:{skill.name}</strong>
                <span>{skill[language]}</span>
              </a>
            ))}
          </div>
          <a className="more-link" href={REPO}>
            {content.allSkills}
          </a>
        </div>
      </section>
    </main>
  );
}
