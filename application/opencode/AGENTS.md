# AGENTS.md

Guidance for AI coding agents in this repository, using OpenCode.

## Global Rules

- Do not read any file that contains "env" in its name or path, and file .opencode\mcp-token.
- When editing project files, always use English for all code-related elements, including comments, variables, functions, class names, file names, folder names, and other identifiers.
- Never run `git commit` or `git push` unless the user explicitly asks to commit or push.

## Progress Tracking (Todos)

- Post a `todowrite` list for any task with 3+ distinct steps, multiple files, or a debugging loop.
- Keep exactly one item `in_progress`; update it the moment a step starts or finishes.
- Narrate each phase in one line: what you are doing now and what the result was.
- Mark `completed` only after verification (tests, lint, command output). If blocked, state the cause and the next attempt instead of silently retrying.
- Add newly discovered follow-ups to the list; cancel stale items.
- For quick questions or a single trivial edit, skip the list but still say what you are checking.

## Caveman

Caveman mode is active unless the user says "stop caveman" or "normal mode". Default mode is lite; `/caveman lite`, `/caveman full`, `/caveman ultra`, `/caveman wenyan`, `/caveman wenyan-lite`, and `/caveman wenyan-ultra` switch intensity for the current session. Respond terse, keep technical substance exact, drop filler. Use normal clarity for code, commits, PR descriptions, destructive confirmations, and security findings.

Skills: `caveman`, `caveman-commit`, `caveman-review`, `caveman-help`, `caveman-compress`.
