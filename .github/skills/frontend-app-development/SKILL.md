---
name: frontend-app-development
description: Use this skill when creating or modifying Next.js frontend features, pages, components, hooks, services, validation, state, and UI behavior.
---

# Frontend App Development

Use this workflow for feature development inside an existing Next.js App Router project.

## Scope

Use this skill for:

- Application logic
- Components and module structure
- Hooks, services, validation, state, and data handling
- Feature UI behavior

Do not use this skill for:

- Installing packages
- Modifying project configuration
- Project scaffolding
- Infrastructure setup

## Workflow

1. Inspect existing routes, components, hooks, services, types, and schemas.
2. Identify whether the task belongs in a route module, shared component, hook, service, lib utility, type, or schema.
3. Keep `page.tsx` as a Server Component.
4. Place client behavior in a colocated module component or hook.
5. Reuse existing shared UI and Tailwind patterns before creating new components.
6. Put API calls, storage, auth, and side effects in services.
7. Put pure reusable helpers in `lib/`.
8. Use react-hook-form and zod for form validation when forms are involved.
9. Use TanStack Query for client-side server-state fetching, caching, and invalidation.
10. Add clear loading, error, empty, and success states when relevant.
11. Keep code modular, typed, and reusable.
12. Run available lint, typecheck, and build commands when the change is complete.

## File and Naming Rules

- Components: `PascalCase.tsx`
- Hooks: `useXxx.ts`
- Services: `xxx.service.ts`
- Utilities: `xxx.util.ts`
- Shared types: `xxx.type.ts`
- Schemas: `*.schema.ts`
- Directories: `kebab-case`
- Prefer named exports.
- Use default exports only where Next.js requires them.

## Strict Rules

- Do not add `'use client'` to `page.tsx`.
- Do not mix business logic with TSX/JSX.
- Do not create overly large components.
- Do not expose sensitive data in frontend code.
- Do not duplicate server state in client state.
