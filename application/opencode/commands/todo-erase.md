---
description: Erase a numbered todo item and renumber the rest
---

Erase one numbered todo item from this session's todo list.

Arguments: $ARGUMENTS

Rules:
- Parse the first whitespace-separated token as the todo number.
- Read the current todo list from context; keep all other todos and their status unchanged.
- Find the todo whose content starts with `<number>.` (for example `2.` matches todo number 2).
- If arguments are missing or not a positive number, do not call `todowrite`; reply exactly: `Usage: /todo-erase <number>`
- If no todo matches that number, do not call `todowrite`; reply exactly: `Todo <number> not found.`
- Remove the matched todo, then renumber all remaining todos sequentially from 1, preserving their order and status: `<new number>. <text without old leading number>`.
- Call `todowrite` exactly once with the full updated list.
- Reply with exactly one line: `Erased todo <number>; <count> todo(s) remaining.`
