# AGENTS.md

This file is optional. Keep it for tools that read `AGENTS.md` directly.

For VS Code Copilot, the primary customization files are:

- `.github/copilot-instructions.md`
- `.github/agents/*.agent.md`
- `.github/skills/*/SKILL.md`

## Recommended Prompt Tags

These tags are optional shortcuts for your own prompting habits:

- `@dev`: use `.github/agents/frontend-developer.agent` and `.github/skills/frontend-app-development/SKILL.md`
- `@setup`: use `.github/agents/frontend-architect.agent` and `.github/skills/frontend-app-setup/SKILL.md`
- `@structure`: use `.github/agents/frontend-developer.agent` and `.github/skills/frontend-app-structure-pattern/SKILL.md`
- `@review`: use `.github/agents/code-reviewer.agent` and `.github/skills/frontend-app-structure-pattern/SKILL.md`

## Priority Order

When multiple scopes apply, follow this order:

1. Setup rules
2. Structure rules
3. Development rules
4. General Copilot instructions

## General Rule

Do not manually load this file for every request. Put always-on rules in `.github/copilot-instructions.md` instead.
