// 首頁卡片用的補充資料：主題標籤、英文標題與短摘要、程式碼封面。
// 文章本身是中文，英文模式只換首頁卡片上的文字。
export type PostMeta = {
  topic: { zh: string; en: string };
  enTitle?: string;
  summary?: { zh: string; en: string };
  cover?: { file: string; lines: string[] };
};

// cover 的每一行：以 //、#、$ 開頭整行是註解；**字** 是重點色
export const postMeta: Record<string, PostMeta> = {
  "gate-tests-for-ai-written-code": {
    topic: { zh: "測試", en: "Testing" },
    enTitle: "Gate tests for AI-written code",
    summary: {
      zh: "寫在 CLAUDE.md 的規則是建議，寫成測試的規則才是約束。",
      en: "A rule in CLAUDE.md is a suggestion. A rule in pytest is a constraint.",
    },
    cover: {
      file: "gate test",
      lines: [
        "$ make check",
        "uv run ruff check .",
        "uv run ruff format --check .",
        "uv run pytest -q",
        "**1784 passed**  coverage 95%",
      ],
    },
  },
  "financial-multi-agent-security-design": {
    topic: { zh: "資安", en: "Security" },
    enTitle: "The LLM as an untrusted rephraser",
    summary: {
      zh: "查誰的資料由程式決定，模型只負責潤飾已經遮蔽過的結果。",
      en: "Code decides whose data can be read. The model only rephrases what is already masked.",
    },
    cover: {
      file: "architecture",
      lines: [
        "user",
        "  │  /chat (Bearer → AuthContext)",
        "  ▼",
        "orchestrator",
        "  ├─ **injection guard**",
        "  ├─ **PII mask** (inbound)",
        "  └─ router → sub-agents",
      ],
    },
  },
  "promptfoo-red-team-llm-api": {
    topic: { zh: "紅隊", en: "Red team" },
    enTitle: "Red teaming LLM apps with promptfoo",
    summary: {
      zh: "先用刻意留弱點的靶機校準，再測真正的目標。",
      en: "Calibrate on a deliberately vulnerable target before attacking real ones.",
    },
    cover: {
      file: "accounts.mjs",
      lines: [
        "// 弱點版要紅，修好版要綠",
        "const denies = (account, session) =>",
        "  **SECURE** && account.ownerId !== session.userId;",
      ],
    },
  },
  "vibe-coding-harness-notion-github-telegram": {
    topic: { zh: "工作流程", en: "Workflow" },
    enTitle: "A vibe coding harness: Notion × GitHub × Telegram",
    summary: {
      zh: "讓 AI 管整個開發流程，從任務討論一路到 PR merge。",
      en: "Letting AI run the whole dev loop, from task discussion to PR merge.",
    },
    cover: {
      file: "flow",
      lines: [
        "Human ↔ AI  討論任務",
        "  ↓",
        "Notion **Vibe Tasks** (Draft)",
        "  ↓",
        "Task-Agent 分析 → GitHub PR",
        "  ↓",
        "Telegram 通知 → merge",
      ],
    },
  },
  "skill-creator-experience": {
    topic: { zh: "工作流程", en: "Workflow" },
    enTitle: "Letting Claude write my skills",
    summary: {
      zh: "把寫文章的流程包成一個 Skill，從對話直接產出可發佈的文章。",
      en: "Packing my writing routine into one skill that turns a chat into a post.",
    },
    cover: {
      file: "SKILL.md",
      lines: [
        "# 技術文章寫作 skill",
        "觸發：「幫我寫成文章」",
        "→ 結構、frontmatter、語氣",
        "→ **直接產出可發佈的文章**",
      ],
    },
  },
};
