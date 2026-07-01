---
name: frontend-app-structure-pattern
description: Use this skill when deciding where frontend files belong in a Next.js App Router TypeScript project, including components, hooks, services, utilities, types, schemas, and page boundaries.
---

# Frontend App Structure Pattern

Use this skill to place files consistently and keep the frontend architecture scalable.

## Core Rule

All `page.tsx` files must be Server Components. Do not add `'use client'` to `page.tsx`.

Use `page.tsx` to:

- Render the route's module component.
- Export static `metadata` or `generateMetadata`.
- Handle server-side page concerns.

Put client hooks, local state, event handlers, and browser-only behavior in colocated module components or hooks.

## File Placement

### Components

- `components/ui/`: shadcn/ui primitives only
- `components/layouts/`: shared or module layout shells
- `components/common/`: shared non-UI-primitives such as EmptyState, ErrorBoundary, PageTransition
- `components/[feature]/`: shared feature-level components
- `app/(authenticated)/[module]/`: route-specific components colocated with `page.tsx`

Rules:

- Use `PascalCase.tsx` for components.
- Keep components presentational when possible.
- Move stateful/reactive logic to hooks.
- Promote a colocated component from `app/[module]/` to `components/[feature]/` when it is reused across two or more routes.

### Hooks

- Location: `hooks/`
- Pattern: `useXxx.ts`
- Use hooks for reusable stateful, reactive, DOM, and event coordination logic.
- Hooks may call services.
- Hooks must not render UI.

### Services

- Location: `services/`
- Pattern: `xxx.service.ts`
- Use services for API calls, storage, auth systems, persistence, and request/response transformation.
- Services must not contain UI logic.

### Lib Utilities

- Location: `lib/`
- Pattern: `xxx.util.ts`
- Use `lib/` for pure reusable helpers, formatting, and local computation.
- Do not put API, storage, or auth side effects in `lib/`.

### Lib Constants

- Location: `lib/constants/`
- Pattern: `xxx.constants.ts`
- Use for static non-API constants such as nav items, role labels, status maps, and app config values.
- Do not place `fetch()` calls or dynamic runtime logic in `lib/constants/`.

### Types

- Location: `types/`
- Pattern: `xxx.type.ts`
- Use for shared domain entities and reusable data structures.
- Component props may stay inline in the component file.

### Schemas

- Location: `schemas/`
- Pattern: `*.schema.ts`
- Schema constants use camelCase with a `Schema` suffix.
- Extract input types with `z.infer`.
- Environment validation belongs in `lib/env.ts`.

Example:

```ts
// schemas/auth.schema.ts
import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export type LoginInput = z.infer<typeof loginSchema>;
```

## Naming Quick Reference

| Category | Pattern | Example | Location |
|---|---|---|---|
| UI component | `PascalCase.tsx` | `Button.tsx` | `components/ui/` |
| Feature component | `PascalCase.tsx` | `LoginForm.tsx` | `components/[feature]/` |
| Module component | `PascalCase.tsx` | `ProductTable.tsx` | `app/[route]/` |
| Hook | `useXxx.ts` | `useUserData.ts` | `hooks/` |
| Service | `xxx.service.ts` | `users.service.ts` | `services/` |
| Utility | `xxx.util.ts` | `currency.util.ts` | `lib/` |
| Type file | `xxx.type.ts` | `auth.type.ts` | `types/` |
| Schema file | `*.schema.ts` | `auth.schema.ts` | `schemas/` |
| Directory | `kebab-case` | `user-settings/` | any folder |

## SEO Metadata

For public or marketing pages with SEO requirements, use the `frontend-marketing-structure-pattern` skill instead. Keep metadata minimal for authenticated app routes.

---

## Decision Guide

| Situation | Use |
|---|---|
| Client state / DOM / events | Hook in `hooks/` |
| API call / auth / storage | Service in `services/` |
| Pure formatting / computation | Utility in `lib/` |
| Static config / label constants | `lib/constants/` |
| Shared domain shape | Type in `types/` |
| Form / input validation | Schema in `schemas/` |
| Reused across 2+ routes | `components/[feature]/` |
| Route-specific only | Colocate in `app/[module]/` |
| Public/marketing SEO metadata | `frontend-marketing-structure-pattern` skill |

---

## Output Checklist

When placing or reviewing files, verify:

- `page.tsx` has no `'use client'`
- Client logic is in a hook or colocated module component
- API calls are in `services/`, not components or hooks directly
- Pure helpers are in `lib/`, not `services/`
- `fetch()` calls do not appear in `lib/constants/`
- Shared types are in `types/`, not duplicated across files
- Zod schemas are in `schemas/` with `z.infer` types extracted
- Components reused across 2+ routes live in `components/[feature]/`
- Folder names are `kebab-case`, component files are `PascalCase.tsx`
- Hooks follow `useXxx.ts` naming and do not render UI
