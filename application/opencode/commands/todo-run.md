---
description: Run todo items in order, or one specific item by number
---

Execute todo items from this session's todo list.

Arguments: $ARGUMENTS

Rules:
- Read the current todo list from context.
- If arguments are non-empty, treat the first whitespace-separated token as todo number N and select only the todo whose content starts with `N.`.
- If arguments are empty, select all todos in ascending leading-number order, skipping items already `completed` or `cancelled`.
- If arguments are non-empty and not a positive number, do not call `todowrite`; reply exactly: `Usage: /todo-run [number]`
- If no todo matches N, do not call `todowrite`; reply exactly: `Todo N not found.`
- For each selected todo, in order:
  1. Call `todowrite` with that todo's status set to `in_progress` (all others unchanged).
  2. Perform the work described by the todo.
  3. Verify the result.
  4. Call `todowrite` with that todo's status set to `completed` (all others unchanged).
- If a todo is blocked, leave its status as `in_progress`, stop, and report the blocker. Do not mark it completed.
- When done, reply with one line: `Ran X/Y todo(s): <numbers>.`
