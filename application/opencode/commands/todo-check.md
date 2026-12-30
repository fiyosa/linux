---
description: Show current todo list and pending task status
---

Report this session's todo list without modifying it.

- List each todo with its status: `pending`, `in_progress`, or `completed`.
- Summarize counts: total, pending, in progress, completed.
- End with one verdict line:
  - `No todos.` if the list is empty.
  - `ALL DONE.` if every task is completed.
  - `STILL PENDING: N task(s).` otherwise, with the pending names.
- Do not call `todowrite`.
- If the todo list is not visible in context, reply exactly: `Todo list unavailable in this session.`
