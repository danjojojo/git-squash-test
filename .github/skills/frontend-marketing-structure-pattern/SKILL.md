---
name: frontend-marketing-structure-pattern
description: Use this skill when implementing SEO metadata for public Next.js App Router pages, including marketing pages, editorial pages, blog content, public product pages, Open Graph metadata, Twitter metadata, canonical URLs, and CMS/API-driven dynamic metadata.
---

# Frontend SEO Pages

Use this skill for SEO-heavy public pages in a Next.js App Router TypeScript project.

This skill is intended for:

- Marketing pages
- Landing pages
- Pricing pages
- Public product pages
- Blog pages
- Editorial/content pages
- Documentation pages
- CMS/API-driven public content
- Open Graph metadata
- Twitter/X card metadata
- Canonical URLs
- Dynamic metadata through `generateMetadata`

For authenticated web app modules, dashboards, admin screens, settings pages, and internal tools, keep metadata simple and use the `frontend-app-structure-pattern` skill instead.

---

## 1. Core Rule

SEO metadata must be handled on the server.

Use Next.js App Router metadata APIs:

- `export const metadata` for static metadata.
- `export async function generateMetadata()` for dynamic metadata.

Do not implement SEO metadata in Client Components.

Do not add `'use client'` to `page.tsx` just to handle metadata.

---

## 2. When to Use Static Metadata

Use static `metadata` when the route has fixed page content.

Good examples:

- Home page
- About page
- Contact page
- Pricing page
- Static marketing landing page
- Static documentation page

Example:

```tsx
// app/pricing/page.tsx
import type { Metadata } from 'next';
import { PricingPage } from './PricingPage';

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Choose the right plan for your team.',
  openGraph: {
    title: 'Pricing',
    description: 'Choose the right plan for your team.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pricing',
    description: 'Choose the right plan for your team.',
  },
};

export default function Page() {
  return <PricingPage />;
}
```

---

## 3. When to Use Dynamic Metadata

Use `generateMetadata` when metadata depends on a route parameter, CMS record, API response, or content entry.

Good examples:

- Blog detail page
- Editorial article page
- Public product detail page
- Documentation article page
- Public profile page
- CMS-driven landing page

Example:

```tsx
// app/blog/[slug]/page.tsx
import type { Metadata } from 'next';
import { BlogArticlePage } from './BlogArticlePage';
import { getArticleSeoMetadata } from '@/services/seo/seo.service';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const seo = await getArticleSeoMetadata(slug);

    return {
      title: seo.title,
      description: seo.description,
      keywords: seo.keywords,
      alternates: seo.canonicalUrl
        ? {
            canonical: seo.canonicalUrl,
          }
        : undefined,
      openGraph: {
        title: seo.ogTitle ?? seo.title,
        description: seo.ogDescription ?? seo.description,
        images: seo.ogImage ? [{ url: seo.ogImage }] : undefined,
        type: 'article',
        publishedTime: seo.publishedDate,
        modifiedTime: seo.modifiedDate,
        authors: seo.author ? [seo.author] : undefined,
      },
      twitter: {
        card: 'summary_large_image',
        title: seo.twitterTitle ?? seo.title,
        description: seo.twitterDescription ?? seo.description,
        images: seo.twitterImage ? [seo.twitterImage] : undefined,
      },
    };
  } catch {
    return {
      title: 'Article',
      description: 'Read this article.',
    };
  }
}

export default function Page() {
  return <BlogArticlePage />;
}
```

---

## 4. SEO Type Placement

Put shared SEO types in `types/`.

Example:

```txt
types/
└── seo.type.ts
```

```ts
// types/seo.type.ts
export interface SeoMetadata {
  title: string;
  description: string;
  keywords?: string[];
  canonicalUrl?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  author?: string;
  publishedDate?: string;
  modifiedDate?: string;
}
```

Rules:

- Use `SeoMetadata` or a domain-specific name such as `ArticleSeoMetadata`.
- Keep shared SEO types in `types/`.
- Keep component-only props inline in the component file.

---

## 5. SEO Service Placement

Put SEO metadata fetching in `services/` because it is an integration boundary.

Example:

```txt
services/
└── seo/
    └── seo.service.ts
```

```ts
// services/seo/seo.service.ts
import type { SeoMetadata } from '@/types/seo.type';

export async function getArticleSeoMetadata(slug: string): Promise<SeoMetadata> {
  const response = await fetch(`${process.env.API_URL}/articles/${slug}/seo`, {
    next: {
      revalidate: 300,
    },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch article SEO metadata');
  }

  return response.json();
}
```

Rules:

- API/CMS fetching belongs in `services/`, not Client Components.
- Do not expose private backend URLs to the browser.
- Use server-side environment variables for server-only metadata fetching.
- Return normalized metadata from services.
- Throw errors from services and handle safe fallbacks in `generateMetadata`.

---

## 6. Static Metadata Constants

For small static public pages, metadata may be stored in `lib/constants/`.

Example:

```txt
lib/
└── constants/
    └── seo.constants.ts
```

```ts
// lib/constants/seo.constants.ts
import type { SeoMetadata } from '@/types/seo.type';

export const STATIC_SEO_METADATA: Record<string, SeoMetadata> = {
  pricing: {
    title: 'Pricing',
    description: 'Choose the right plan for your team.',
  },
  about: {
    title: 'About Us',
    description: 'Learn about our mission and team.',
  },
};
```

Rules:

- Use constants for stable, non-CMS metadata.
- Use services for dynamic API/CMS metadata.
- Do not place dynamic API/CMS fetching in `lib/constants/`.

---

## 7. Canonical URL Rules

Use canonical URLs for public pages that may have duplicate or parameterized versions.

Good examples:

- Blog articles
- Product pages
- Documentation pages
- Landing pages with tracking parameters
- Paginated or filtered public pages

Example:

```ts
alternates: {
  canonical: 'https://example.com/blog/my-article',
}
```

Rules:

- Prefer absolute canonical URLs.
- Keep canonical generation centralized when possible.
- Do not use private/internal URLs as canonicals.
- Do not add canonicals to internal authenticated app routes unless there is a clear SEO reason.

---

## 8. Open Graph Rules

Use Open Graph metadata for public pages likely to be shared.

Include:

- `title`
- `description`
- `images`
- `type`
- `url` when available

Common types:

- `website` for marketing and landing pages
- `article` for blog/editorial pages

Example:

```ts
openGraph: {
  title: seo.ogTitle ?? seo.title,
  description: seo.ogDescription ?? seo.description,
  images: seo.ogImage ? [{ url: seo.ogImage }] : undefined,
  type: 'article',
}
```

Rules:

- Use fallback values when OG-specific fields are missing.
- Do not return broken image URLs.
- Prefer share-ready image dimensions from the content/CMS layer.

---

## 9. Twitter/X Card Rules

Use Twitter metadata for public pages likely to be shared.

Default card:

```ts
twitter: {
  card: 'summary_large_image',
  title: seo.twitterTitle ?? seo.title,
  description: seo.twitterDescription ?? seo.description,
  images: seo.twitterImage ? [seo.twitterImage] : undefined,
}
```

Rules:

- Prefer `summary_large_image` when a share image exists.
- Use fallback title and description when Twitter-specific fields are missing.
- Do not include invalid or empty image arrays.

---

## 10. Fallback Metadata Rules

Always return safe fallback metadata from `generateMetadata` if fetching fails.

Example:

```ts
return {
  title: 'Article',
  description: 'Read this article.',
};
```

Rules:

- Never let metadata fetch failures break the page.
- Do not expose raw error messages in metadata.
- Use generic but useful fallback titles and descriptions.
- Log errors only when appropriate for the environment and logging policy.

---

## 11. Site Structure

For a full marketing or editorial site, use this structure.

```txt
app/
├── layout.tsx                    ← root layout with default metadata template
├── page.tsx                      ← home / hero landing page
├── about/
│   └── page.tsx
├── pricing/
│   └── page.tsx
├── blog/
│   ├── page.tsx                  ← blog index
│   └── [slug]/
│       ├── page.tsx
│       ├── BlogArticlePage.tsx
│       ├── ArticleHeader.tsx
│       ├── ArticleBody.tsx
│       └── RelatedArticles.tsx
├── robots.ts
└── sitemap.ts
```

For shared marketing layout (nav, footer), use a route group:

```txt
app/
└── (marketing)/
    ├── layout.tsx                ← marketing shell with nav/footer
    ├── page.tsx
    ├── about/
    └── pricing/
```

Rules:

- `page.tsx` remains a Server Component.
- `generateMetadata` lives in `page.tsx`.
- Content rendering components may be server or client depending on behavior.
- Interactive widgets should be isolated in client components.
- Content fetching for page rendering should stay server-side when possible.

---

## 12. Root Layout Metadata

Define the default title template in `app/layout.tsx` so all child pages only need to return a plain `title` string.

Example:

```tsx
// app/layout.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    template: '%s | Acme',
    default: 'Acme',
  },
  description: 'Acme helps teams ship faster.',
};
```

Rules:

- Always define `title.template` and `title.default` in the root layout.
- Child pages return only `title: 'Page Name'` — the template applies automatically.
- Override `description` per page when the content differs.
- Do not duplicate the site name in individual page `title` values.

---

## 13. Robots and Sitemap

Place `robots.ts` and `sitemap.ts` directly in `app/`. Do not add these to authenticated app routes.

### robots.ts

```ts
// app/robots.ts
import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${process.env.NEXT_PUBLIC_APP_URL}/sitemap.xml`,
  };
}
```

### sitemap.ts

```ts
// app/sitemap.ts
import type { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getPublishedArticles();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${process.env.NEXT_PUBLIC_APP_URL}/`, lastModified: new Date() },
    { url: `${process.env.NEXT_PUBLIC_APP_URL}/about`, lastModified: new Date() },
    { url: `${process.env.NEXT_PUBLIC_APP_URL}/pricing`, lastModified: new Date() },
  ];

  const articleRoutes: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${process.env.NEXT_PUBLIC_APP_URL}/blog/${a.slug}`,
    lastModified: a.updatedAt,
  }));

  return [...staticRoutes, ...articleRoutes];
}
```

Rules:

- Use `NEXT_PUBLIC_APP_URL` for all absolute URLs — never hardcode the domain.
- Include static marketing routes in `sitemap.ts` alongside dynamic content routes.
- Do not include authenticated or internal app routes in the sitemap.
- Do not block crawlers via `robots.ts` in production unless explicitly required.

---

## 14. Decision Guide

| Situation | Use |
|---|---|
| Static marketing page | `metadata` in `page.tsx` |
| Blog/article/product page with slug | `generateMetadata` in `page.tsx` |
| Metadata from CMS/API | Server-side service in `services/` |
| Shared SEO shape | `types/seo.type.ts` |
| Fixed metadata constants | `lib/constants/seo.constants.ts` |
| Canonical URL needed | `alternates.canonical` |
| Social sharing needed | `openGraph` and `twitter` |
| Authenticated dashboard/internal app route | Keep metadata minimal; use `frontend-app-structure-pattern` |

---

## 15. Output Checklist

When implementing SEO pages, verify:

- `page.tsx` has no `'use client'`.
- Static pages use `metadata`.
- Dynamic pages use `generateMetadata`.
- Metadata fetching happens server-side.
- API/CMS metadata fetching lives in `services/`.
- Shared SEO types live in `types/`.
- Static metadata constants live in `lib/constants/`.
- Fallback metadata is returned when fetching fails.
- Open Graph fields have safe fallbacks.
- Twitter fields have safe fallbacks.
- Canonical URLs are absolute when used.
- Root `layout.tsx` defines `title.template` and `title.default`.
- `robots.ts` exists and references the sitemap URL.
- `sitemap.ts` includes both static routes and dynamic content routes.
- `NEXT_PUBLIC_APP_URL` is used for all absolute sitemap/canonical URLs.
- Internal authenticated app routes do not include unnecessary SEO-heavy logic.
