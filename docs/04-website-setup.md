# 04 — Portfolio Website (Astro + Tailwind + MDX)

## 1. Scaffold
From the `portfolio/` folder:

```bash
npm create astro@latest site -- --template minimal --install --git --typescript strict
```
```bash
cd site
```
```bash
npx astro add tailwind mdx react sitemap
```
```bash
npm run dev
```
Open http://localhost:4321.

## 2. Structure

```
site/
├── astro.config.mjs
├── public/
│   └── media/<project>/        ← GIFs, videos, screenshots
└── src/
    ├── content.config.ts       ← defines the "projects" collection
    ├── content/projects/       ← one .mdx per project (templates/CASE_STUDY.mdx)
    ├── components/
    │   ├── ProjectCard.astro
    │   ├── Mermaid.astro
    │   └── demos/              ← React "try it" widgets
    ├── layouts/Base.astro
    └── pages/
        ├── index.astro         ← intro + grid of ProjectCards
        ├── about.astro
        └── projects/[slug].astro
```

## 3. Content collection (`src/content.config.ts`)

```ts
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    repo: z.string().url(),
    demo: z.string().url().optional(),
    cover: z.string(),            // e.g. /media/claimpilot/cover.png
    stack: z.array(z.string()),
    order: z.number().default(99),
    featured: z.boolean().default(false),
  }),
});

export const collections = { projects };
```

## 4. Project page (`src/pages/projects/[slug].astro`)

```astro
---
import { getCollection, render } from 'astro:content';
import Base from '../../layouts/Base.astro';

export async function getStaticPaths() {
  const projects = await getCollection('projects');
  return projects.map((p) => ({ params: { slug: p.id }, props: { p } }));
}
const { p } = Astro.props;
const { Content } = await render(p);
---
<Base title={p.data.title}>
  <article class="prose prose-lg mx-auto px-4 py-12 dark:prose-invert">
    <h1>{p.data.title}</h1>
    <p class="lead">{p.data.summary}</p>
    <p>
      <a href={p.data.repo}>GitHub repo</a>
      {p.data.demo && <> · <a href={p.data.demo}>Live demo</a></>}
    </p>
    <Content />
  </article>
</Base>
```

Add `@tailwindcss/typography` to get the `prose` styles:

```bash
npm i -D @tailwindcss/typography
```

## 5. Home page cards
In `index.astro`, use `getCollection('projects')`, sort by `order`, and render a `ProjectCard` with the cover, title, summary and stack tags.

## 6. Optional: live GitHub stats at build time

```ts
const res = await fetch(`https://api.github.com/repos/${owner}/${repo}`);
const { stargazers_count, pushed_at, language } = await res.json();
```

Unauthenticated calls are limited to 60 per hour, which is fine for a few repos at build time.

## 7. Diagrams
The simplest approach is to export the Mermaid diagram to SVG (https://mermaid.live → Export) and save it in `public/media/<project>/flow.svg`. For live rendering, add a small `Mermaid.astro` component that loads `mermaid` on the client.

## Design tips
- One accent color, plenty of whitespace, and a readable font (Inter or Geist).
- Lead each project page with the GIF or video, then the explanation.
- Support dark mode (Tailwind `dark:` classes).
- Test at phone width.
