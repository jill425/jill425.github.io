---
title: "Hook 是絆線，不是安全邊界：讓 Claude Code 在 rm -rf 之前先問人"
date: "2026-12-11"
description: "我寫了一個 Claude Code hook，在 agent 執行 rm -rf、git push --force、寫資料庫之前要求確認。寫完才發現，換個寫法就繞得過，規則永遠追不完。這篇整理這個 hook 怎麼做、它擋得到和擋不到什麼，以及真正的安全邊界應該放在哪裡。"
tags: ["Claude Code", "Hooks", "Security", "AI Agent", "Sandbox"]
category: "tutorial"
lang: "zh-TW"
draft: false
---

## 一句話核心觀點

Hook 適合當**提醒**：在 AI 照常寫法做危險動作時攔一下。但它只比對字串，換個寫法就繞得過，所以它不能是你唯一的防線。

## 背景

我的 Claude Code 工作流有一條規則：**破壞性操作先問人**。`rm -rf`、`git push --force`、`git reset --hard`、刪分支、資料庫寫入或改表結構，都要先說明動什麼、影響什麼，等我回覆再做。

這條規則原本只寫在文字裡。有人在場時還好，但我常常讓 agent 用 `claude -p` 跑一整晚。沒人看的時候，沒有任何東西擋得住它自己判斷「這次應該沒關係」。

所以我把它寫成一個 hook。

## 做法：PreToolUse hook 回 ask

Claude Code 的 hook 可以掛在工具執行之前（`PreToolUse`）。我寫了一支 `guard.sh`，掛在兩種工具上：

```json
{
  "PreToolUse": [
    { "matcher": "Bash",    "hooks": [{ "type": "command", "command": "guard.sh" }] },
    { "matcher": "mcp__.*", "hooks": [{ "type": "command", "command": "guard.sh" }] }
  ]
}
```

它檢查兩類東西：

- **Bash 指令**：`rm -rf`、`git push --force`、`git reset --hard`、刪分支。
- **名稱帶資料庫引擎的 MCP 工具**（例如名稱裡有 `postgres`、`sqlite`）：輸入裡有寫入或改表結構的 SQL。

偵測到就回一個 `permissionDecision: "ask"`，附上理由：

```json
{
  "hookSpecificOutput": {
    "hookEventName": "PreToolUse",
    "permissionDecision": "ask",
    "permissionDecisionReason": "破壞性操作先問人。先向使用者說明動什麼、影響什麼，等回覆再做；無人值守時把這張單記為卡住。偵測到：rm -rf：rm -rf build"
  }
}
```

理由寫得像給 agent 的指示，而不只是「被擋了」。這樣它被擋下之後知道下一步該做什麼，而不是換個寫法再試一次。

## ask 之後會發生什麼，要看模式

這是我寫完才花時間研究的部分：

| 模式 | hook 回 ask 的結果 |
| --- | --- |
| 有人在場 | 跳出確認，由人決定 |
| `claude -p` 無人值守 | 沒人能回答，Claude Code 拒絕這個呼叫，理由回給 agent |
| bypassPermissions | 不會跳確認，所以我讓 hook 直接回 deny，並請使用者自己執行 |

無人值守時，我不想依賴「沒人回答所以被拒絕」這種行為，所以加了一個環境變數 `JILL425_GUARD=deny`，讓它一律直接拒絕。agent 收到拒絕後，照規則把這張單記成「卡住」，跳過去做下一張。

## 例外：暫存目錄要放行

一開始 hook 擋得太兇，連 agent 清自己的暫存目錄都要問。我的流程會要求審查者在暫存目錄開 worktree、用完刪掉，結果收尾的 `rm -rf` 被擋，暫存目錄就一直留在那裡。

所以目標都在暫存目錄裡的 `rm -rf` 要放行。但要小心：

- 路徑裡有 `..` 的不算。
- 整個暫存目錄本身（`/tmp`、`/tmp/*`）不算。
- 用變數組出來的路徑看不出值，一律當成不在暫存目錄。只有一種例外：同一個指令裡、開頭用字面的絕對路徑指定過一次，例如 `S=/tmp/rv1 && ... && rm -rf $S`。

## 它擋不到什麼

寫完 hook，我開始寫測試，把各種寫法列出來。擋得到的變體有不少：`/bin/rm`、`bash -c "..."`、`git -c k=v push --force`、`push +main`。

但擋不到的也很多，我直接寫進測試，當成「已知限制」：

```python
NOT_CAUGHT = [
    "x=rm; $x -rf src",
    "python3 -c \"import shutil; shutil.rmtree('src')\"",
    "perl -e 'system(\"rm -rf src\")'",
    "find . -name '*.py' -delete",
    "git clean -fdx",
    "git checkout -- .",
    "git stash drop",
]
```

每一條都能做到跟 `rm -rf` 一樣的破壞。再加規則也追不完，因為能刪檔的方法本來就無限多。

資料庫也一樣：走 Bash 的資料庫 CLI（`psql`、`sqlcmd`）它不攔。而且 hook 分不出本機開發庫和正式庫，如果攔得太寬，每次建測試表都要問，反而沒法用。

還有反方向的誤判：commit 訊息裡寫了「移除 `rm -rf` 的用法」，也可能被攔下來。字串比對就是這樣。

## 真正的安全邊界要放在 hook 外面

既然 hook 是絆線，那真正擋住破壞的是什麼？我現在無人值守時會設這三層：

1. **在沙箱或 devcontainer 裡跑**：Claude Code 有內建的 sandboxing，檔案系統和網路都可以限制。就算 agent 想辦法刪了東西，也只刪得到容器裡的。
2. **不給正式環境的寫入帳號**：資料庫連線用唯讀帳號。「正式環境只讀」這條規則，靠的是帳號權限，不是 hook。
3. **一定不准的工具寫進權限規則**：在 `~/.claude/settings.json` 用 `deny` 擋掉，例如會寫資料庫的 MCP 工具。`deny` 在任何模式下都會擋。

```json
{ "permissions": { "deny": ["mcp__<server>__<會寫入的工具>"] } }
```

## 那 hook 還有用嗎

有。它的價值在於**正常情況下的提醒**。

AI 不是在想辦法攻擊我，它大部分時候只是照最常見的寫法做事。一個照常寫法的 `rm -rf` 或 `git push --force` 被攔下來，就是一次「等一下，你確定嗎」的機會。這已經能擋掉很多不小心的錯。

只是要記得：它是提醒，不是保證。

## 結論

- **Hook 適合當絆線**：AI 照常寫法做危險動作時攔一下，讓人有機會確認。
- **把擋不到的寫法也寫進測試**：知道自己的極限在哪，比假裝能全擋更有用。
- **無人值守時用 deny 而不是 ask**：不要依賴沒寫清楚的預設行為。
- **安全邊界放在 hook 外面**：沙箱、唯讀帳號、權限規則的 deny。這些不管 AI 用什麼寫法都繞不過。
