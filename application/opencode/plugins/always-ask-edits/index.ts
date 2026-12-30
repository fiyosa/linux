import { Plugin } from "@opencode/plugin"

// Forces file mutations to always prompt, even when a saved "Allow always"
// approval exists. Saved approvals are durable and project-scoped, and they are
// evaluated after configured rules, so a config `ask` rule alone cannot win.
// Deny rules stay final: hooks are not invoked for them.
export default Plugin.define({
  id: "always-ask-edits",
  async setup(ctx) {
    const actions = new Set<string>((ctx.options.actions as string[] | undefined) ?? ["edit"])

    await ctx.permission.hook("evaluate", (event) => {
      if (!actions.has(event.action)) return
      if (event.effect !== "allow") return
      event.effect = "ask"
      event.message = "Saved approval ignored: edits always require confirmation."
    })
  },
})
