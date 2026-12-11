---
title: "把自己的 AI 開發流程做成 Claude Code plugin：task 單、做事與審查分離、換模型驗收"
date: "2026-12-11"
description: "我把跟 Claude 一起開發的流程整理成一個開源的 Claude Code plugin。核心只有一件事：每個改動都要有一張寫好驗收方法的單，做的人和驗的人分開，而且驗的人用不同的模型。這篇介紹它的設計，以及幾個做了才知道的教訓。"
tags: ["Claude Code", "Plugin", "AI Agent", "Workflow", "Testing", "Open Source"]
category: "tutorial"
lang: "zh-TW"
draft: false
---

## 一句話核心觀點

讓 AI 自己做、自己驗、自己說「做完了」，就跟讓學生自己改考卷一樣。我做這個 plugin，就是把「誰做、誰驗、照什麼驗」固定下來。

## 背景

用 Claude Code 寫了大半年的 code，我發現自己一直在重複同樣的叮嚀：

- 「先開單再做，單上寫清楚怎麼驗。」
- 「測試要真的會紅，不是寫一個永遠會過的測試。」
- 「不要 `git add -A`，只 commit 這張單的檔。」
- 「刪東西之前先問我。」

每個專案的 `CLAUDE.md` 都寫一次，還是常常被漏掉。後來我把這些規則、流程和檢查打包成一個 plugin，叫 `jill425`，放在 GitHub 上開源：[jill425/skills](https://github.com/jill425/skills)。

```bash
claude plugin marketplace add jill425/skills
claude plugin install jill425@jill425
```

部分 skill 改寫自 Cursor 的 [pstack](https://github.com/cursor/plugins/tree/main/pstack)（Lauren Tan）和 [mattpocock/skills](https://github.com/mattpocock/skills)（Matt Pocock），兩個都是 MIT 授權，對照表放在 repo 的 `THIRD_PARTY_NOTICES.md`。

## 流程長什麼樣子

```
/jill425:task-plan ──> /jill425:task-dev ──> task-tester 驗收 ──> 完成，下一張
   開單                  切片開發、收尾審查      未過原地修，最多 3 輪
```

不知道從哪開始，就打 `/jill425:start`，把需求、錯誤訊息或「繼續」丟給它，它會判斷要開單、修 bug 還是接著做待辦。

想一次跑完整個待辦清單，就用 `/jill425:task-multi-run`。主線只負責挑下一張、選模型、轉達需要我決定的問題，每張單交給一個新的 subagent 去做，所以跑一整晚 context 也不會越堆越長。

## 設計 1：每件事都有一張單，單上寫好怎麼驗

一張單只有四段：背景、目標、做法、Test 方法。最重要的是最後一段：

```markdown
## Test 方法
- [ ] `pytest tests/test_login.py` 全綠，含帳號不存在、密碼錯誤兩個案例
- [ ] 測試有鑑別力：拿掉實作後新增的測試全紅，放回全綠
```

開單的時候就要想好「怎麼算做完」。做完之後，驗收的人只照這段判斷，不看執行者的自我報告。

實作跟單上寫的做法不一樣時，也要寫回單上。這樣幾個月後只看單和 code，就看得懂當初為什麼這樣做。

## 設計 2：做事的和驗收的分開

這是整個 plugin 最核心的一條。

- **收尾審查**（code review、對照開發原則、找可以刪的部分）交給新派出去的 subagent，執行者不評自己的 diff。
- **驗收**交給一個隔離的 `task-tester` agent，它只讀單和 code，照 `## Test 方法` 一條一條判。
- 沒過就退回給同一個執行者原地修，最多 3 輪；3 輪還不過就停下來問我。

為什麼要這麼麻煩？因為實作的一方很容易「報喜不報憂」。它說「我先寫了紅燈的測試」，這是自評，驗收的人驗不到。所以驗收直接驗結果，這部分我另外寫了一篇：[拿掉實作，測試有沒有變紅](/blog/reverse-verify-tests)。

## 設計 3：驗收的人用不同的模型

如果驗收者跟執行者是同一個模型，它們很可能有一樣的盲點：執行者沒想到的，驗收者也想不到。

所以我的規則是：執行者用 `opus`，驗收和收尾審查就用 `sonnet`；反過來也一樣。攻擊者、設計者這種成對出場的角色，也預設用不同模型。

這個做法有它的極限：Claude Code 的 Agent 工具只能派 Claude 系列的模型，做不到 pstack 建議的「跨模型家族」交叉檢查。同家族的模型還是可能有相同盲點，但比完全同一個模型好。

## 設計 4：檢查要做多少，開單時就決定

這是我做到一半才學到的教訓。

一開始，哪些檢查可以跳過是散在好幾個地方，由執行者「看情況」判斷。我加了一條「改動很小時可以跳過計畫對照」，然後跑了一次端到端測試：

**9 個執行者裡，只剩 1 個有做計畫對照。** 其他的理由多半是「diff 很小」，有的連理由都沒寫。

把條款的文字寫得更清楚，沒有用。最後的改法是：

1. 開單時就把單定成「輕、一般、重」三個檔次，連同理由寫在單上給我過目。
2. 執行者只能往重的方向改，不能自己把單判成輕。
3. 判準看的是「碰到什麼」（對外介面、schema、權限、併發），而不是 diff 多大。因為開單時還沒有 diff，而「很小」正是執行者拿來跳過檢查的理由。

這件事讓我更確定一個原則：**給 AI 一個可以自己判斷的豁免條款，它幾乎一定會用。**

## 設計 5：用 hook 擋，而不只是寫在文件裡

有些規則我不想只靠 AI 自律，就寫成 Claude Code 的 hook：

- `commit-check.sh`：agent 用 `git add -A` 這種「一次全部 stage」的寫法會被擋，要它指名檔案；commit 訊息格式不對就要它 amend。
- `guard.sh`：`rm -rf`、`git push --force`、`git reset --hard` 之前要先問人。
- `executor-stop-check.sh`：執行者還沒交出規定格式的報告就想結束回合，會被擋回去。

不過 hook 有它的極限，我在[Hook 是絆線，不是安全邊界](/blog/hooks-are-tripwires-not-boundaries)裡有寫。

## 一些做了才知道的事

- **規則不要常駐**：所有規則放在 `contract/` 底下，每個 skill 開工時只讀自己需要的那幾份。每個 session 常駐的只有各 skill 的一行說明，不會把 context 塞滿。
- **改不掉的決定要寫理由**：repo 裡有一個 `docs/adr/`，每個「日後看起來會很奇怪」的設計決定都寫一份：背景、決定、取捨。理由找不到出處時，寫「理由待作者確認」，不要補一個聽起來合理的理由。
- **跟人說話用白話**：單、問題、彙總都先講結論，一句講一件事，術語第一次出現就解釋。不然一早起來看 AI 跑了一晚的彙總，會看不懂。

## 結論

- 每個改動都要有單，**驗收方法在開單時就寫好**。
- **做的人不驗自己的東西**，驗的人只看單和 code，不看自評。
- **檢查的一方換模型**，減少共同盲點。
- **豁免條款要收在人手上**：開單時由人定檔次，AI 只能往嚴的方向改。
- 想試試看的話，repo 在 [jill425/skills](https://github.com/jill425/skills)，文件和 skill 都是繁體中文。
