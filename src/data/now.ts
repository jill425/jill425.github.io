// 首頁「這週在做」。每週更新週記時順手改這裡；清空陣列就不顯示這一區。
export type NowItem = { kind: string; text: string };

export const nowUpdated = "2026-12-11";

export const now: Record<"en" | "zh", NowItem[]> = {
  en: [
    {
      kind: "Learning",
      text: "Using Notion as Claude's long-term memory: playbook, dev log and decision log.",
    },
    {
      kind: "Building",
      text: "Redesigning this site into a notebook I update every week.",
    },
    {
      kind: "Practicing",
      text: "Red teaming LLM apps: prompt injection, prompt leakage and PII.",
    },
  ],
  zh: [
    {
      kind: "在學",
      text: "把 Notion 當成 Claude 的長期記憶：工作手冊、開發日誌、決策紀錄怎麼分。",
    },
    { kind: "在做", text: "把這個網站改版成每週更新的工作筆記本。" },
    {
      kind: "在練",
      text: "LLM 應用的紅隊測試：prompt injection、提示洩漏與個資。",
    },
  ],
};
