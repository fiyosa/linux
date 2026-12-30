---
description: Overwrite an existing numbered todo item
---

Edit one numbered todo item in this session's todo list.

Arguments: $ARGUMENTS

Rules:
- Parse the arguments as `<number> <new task text>`: the first whitespace-separated token is the todo number, the rest is the replacement text.
- Read the current todo list from context; keep all other todos and their status unchanged.
- Find the todo whose content starts with `<number>.` (for example `2.` matches todo number 2).
- If arguments are missing or malformed, do not call `todowrite`; reply exactly: `Usage: /todo-edit <number> <new task text>`
- If no todo matches that number, do not call `todowrite`; reply exactly: `Todo <number> not found.`
- Replace the matched todo's content with `<number>. <new task text>`, keeping its current status.
- Call `todowrite` exactly once with the full updated list.
- Reply with exactly one line: `Updated todo <number>: <new task text>`
