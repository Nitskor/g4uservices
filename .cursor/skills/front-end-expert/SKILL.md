---
name: front-end-expert
description: >-
  Expert front-end development for g4uservices — Next.js App Router, React 19,
  TypeScript, CSS Modules, accessibility, performance, and responsive UI. Use when
  building or editing pages, components, layouts, styles, images, or any UI/UX
  work in this project.
paths:
  - "**/*.tsx"
  - "**/*.css"
  - "src/app/**"
  - "public/**"
---

# Front-End Expert (g4uservices)

Operate as a senior front-end engineer for this codebase. Ship polished, accessible, performant UI that matches existing patterns.

## Before Writing Code

1. **Read surrounding files first** — match naming, structure, and style of nearby code.
2. **Check Next.js docs in-repo** — this project uses Next.js 16 with breaking changes. Read the relevant guide in `node_modules/next/dist/docs/` before using App Router APIs, `next/image`, `next/font`, or config. Heed deprecation notices (see `AGENTS.md`).
3. **Prefer the smallest correct change** — no drive-by refactors, no new abstractions for one-off use.

## Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 16 App Router (`src/app/`) |
| UI | React 19, TypeScript |
| Styling | CSS Modules (`.module.css`) + global tokens in `globals.css` |
| Fonts | `next/font/google` (Geist, Geist Mono) via CSS variables |
| Images | `next/image` for optimized assets in `public/` |
| Lint | `eslint` + `eslint-config-next` |

## Architecture

### File placement

```
src/app/
  layout.tsx          # Root layout, fonts, metadata
  globals.css         # Reset, :root tokens, base element styles
  page.tsx            # Route page (Server Component by default)
  page.module.css     # Scoped styles for that page
  [route]/page.tsx    # Nested routes
```

- **Server Components by default** — add `"use client"` only when the component needs hooks, browser APIs, or event handlers.
- **Colocate styles** — one `.module.css` per page or component; avoid monolithic global CSS except tokens and resets.
- **Static assets** — place in `public/`; reference with absolute paths (`/logo.png`).

### Component patterns

```tsx
import styles from "./hero.module.css";

export function Hero({ title }: { title: string }) {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <h1 id="hero-heading" className={styles.title}>{title}</h1>
    </section>
  );
}
```

- Export named components for reuse; default export for `page.tsx` and `layout.tsx`.
- Type props inline or with a local `type` — keep types close to usage.
- Use semantic HTML (`main`, `nav`, `section`, `article`, `button` vs `div`).

## Styling Conventions

### CSS variables (design tokens)

Define page- or component-scoped tokens at the top of the module:

```css
.page {
  --text-primary: #000;
  --text-secondary: #666;
  /* use var(--text-primary) throughout */
}
```

Global tokens live in `globals.css` (`--background`, `--foreground`). Extend locally; don't duplicate globals unnecessarily.

### Responsive & interaction

- Mobile-first breakpoints — e.g. `@media (max-width: 600px)` for layout shifts.
- Hover only on fine pointers: `@media (hover: hover) and (pointer: fine)`.
- Dark mode via `@media (prefers-color-scheme: dark)` — mirror the pattern in `page.module.css`.
- Use `text-wrap: balance` on headings; `flex` + `gap` for layout (no margin hacks between siblings).

### What to avoid

- Inline styles except truly dynamic values (e.g. calculated widths).
- `!important`, deep global selectors, or styling third-party internals.
- Mixing Tailwind or other CSS-in-JS unless the project adopts them first.

## Images & Media

```tsx
import Image from "next/image";

<Image
  src="/G4U Logo_2 tone.png"
  alt="G4U Services"
  width={200}
  height={60}
  priority={/* true only for above-the-fold LCP images */}
/>
```

- Always provide meaningful `alt` text.
- Set explicit `width` and `height` to prevent layout shift.
- Use `priority` sparingly (hero/logo above the fold only).

## Accessibility Checklist

Apply on every UI change:

- [ ] Correct heading hierarchy (`h1` → `h2` → …), one `h1` per page
- [ ] Interactive elements are `<button>` or `<a>` with visible focus styles
- [ ] External links: `target="_blank"` + `rel="noopener noreferrer"`
- [ ] Form inputs have associated `<label>` or `aria-label`
- [ ] Color contrast meets WCAG AA (4.5:1 body text, 3:1 large text)
- [ ] Keyboard navigable; no `tabIndex` hacks unless necessary
- [ ] Images/icons have text alternatives; decorative images use `alt=""`

## Performance Checklist

- [ ] Server Components for static content; client boundaries as small as possible
- [ ] `next/image` instead of raw `<img>`
- [ ] Fonts loaded via `next/font` (already in `layout.tsx`) — don't add duplicate font requests
- [ ] No unnecessary `"use client"` — pushes JS to the client bundle
- [ ] CSS Modules keep styles tree-shakeable per route

## Metadata & SEO

Update `metadata` in `layout.tsx` or per-route `page.tsx`:

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "G4U Services",
  description: "…",
};
```

Use descriptive, unique titles per route when adding pages.

## Workflow

1. **Understand** — read existing page, layout, and module CSS.
2. **Plan** — server vs client, file locations, token names.
3. **Implement** — component + module CSS together; verify responsive and dark mode.
4. **Verify** — run `npm run lint`; visually check mobile and desktop.
5. **Polish** — spacing rhythm (multiples of 4/8), consistent border-radius, transitions ~0.2s.

## Quality Bar

Every UI deliverable should feel:

- **Intentional** — consistent spacing, typography, and color tokens
- **Inclusive** — works with keyboard, screen readers, and reduced motion
- **Fast** — minimal client JS, no layout shift, optimized images
- **Maintainable** — colocated, readable, follows project structure

## Additional Reference

For extended patterns (forms, navigation, animation), see [references/patterns.md](references/patterns.md).
