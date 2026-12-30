---
description: Append a new numbered todo item
---

Append one new todo item to this session's todo list.

Task text: $ARGUMENTS

Rules:
- Read the current todo list from context; keep all existing todos and their status unchanged.
- Number the new item: `N = 1` if the list is empty, otherwise `N = max leading number + 1` (fall back to item count + 1 if no item is numbered).
- New todo content: `N. <task text>`, status `pending`.
- Call `todowrite` exactly once with the full updated list (existing + new).
- If task text is empty, do not call `todowrite`; reply exactly: `Usage: /todo-add <task text>`
- Otherwise reply with exactly one line: `Added todo N: <task text>`
