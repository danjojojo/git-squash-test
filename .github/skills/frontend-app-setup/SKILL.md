---
name: frontend-app-setup
description: Use this skill when setting up, scaffolding, or configuring a Next.js App Router project with TypeScript, Tailwind CSS, shadcn/ui, providers, tooling, environment variables, and build verification.
---

# Frontend App Setup

Use this workflow for project initialization, scaffolding, dependency setup, and configuration.

## Scope

Use this skill for:

- Project scaffolding and initialization
- Dependency installation and configuration
- Folder structure setup
- Environment variable templates
- Linting, formatting, and build tooling
- Generic layout shell scaffolding

Do not use this skill for:

- Feature-specific UI
- Business logic
- API endpoint implementation
- Module-specific RBAC policy

## Required First Step: Node LTS Check

Before installing dependencies, run:

```bash
nvm install --lts
nvm use --lts
node -p "process.release.lts"
```

If the command does not return an LTS codename, stop and fix the Node version first.

## Package Manager Rules

- Use `pnpm` only.
- Use stable, LTS-compatible package versions.
- Avoid alpha, beta, rc, canary, `latest`, `*`, or open-ended ranges for core dependencies.
- Keep `pnpm-lock.yaml` committed and authoritative.

## Baseline Setup

Set up:

- Next.js App Router
- TypeScript strict mode
- Tailwind CSS
- shadcn/ui baseline components
- TanStack Query provider
- App provider with shadcn Toaster
- Path aliases such as `@/components`, `@/hooks`, `@/services`, `@/lib`
- ESLint and Prettier
- `.env.local` template
- README with setup steps, environment variables, and scripts

## Base Folder Structure

```text
app/
components/
hooks/
services/
lib/
contexts/
providers/
types/
schemas/
tests/
```

## Layout Shell Scaffolding

Allowed:

- Create placeholder Header, Sidebar, and Footer in `components/layouts/`.
- Compose the shell in `app/(authenticated)/layout.tsx`.
- Use Tailwind CSS and `cn()`/`clsx` for conditional classes.

Not allowed:

- Feature-specific navigation behavior
- Business workflow logic
- Hardcoded role-policy decisions
- Custom CSS files for one-off styling

## Environment Template

Create `.env.local` with:

```bash
NEXT_PUBLIC_APP_NAME=
NEXT_PUBLIC_APP_URL=
NEXT_PUBLIC_APP_ENV=
API_URL=
```

Never hardcode secrets.

## Verification

After scaffolding or config changes:

```bash
pnpm build
```

Also run available lint and typecheck scripts. Fix all TypeScript, lint, build, and module resolution errors before finishing.
