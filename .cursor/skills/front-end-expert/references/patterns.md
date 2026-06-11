# Front-End Patterns Reference

Load this file when implementing common UI patterns not covered inline in SKILL.md.

## Navigation

```tsx
// Server Component — use <Link> from next/link for internal routes
import Link from "next/link";
import styles from "./nav.module.css";

export function Nav() {
  return (
    <nav className={styles.nav} aria-label="Main">
      <Link href="/" className={styles.link}>Home</Link>
      <Link href="/services" className={styles.link}>Services</Link>
    </nav>
  );
}
```

- Mark current page with `aria-current="page"` on the active link.
- Mobile menu: prefer a `<button>` toggle with `aria-expanded` and `aria-controls`.

## Forms (Client Component)

```tsx
"use client";

import { useState, type FormEvent } from "react";
import styles from "./form.module.css";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "done">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    // submit logic
    setStatus("done");
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form} noValidate>
      <label htmlFor="email">Email</label>
      <input id="email" name="email" type="email" required autoComplete="email" />
      <button type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending…" : "Send"}
      </button>
    </form>
  );
}
```

- Associate errors with `aria-describedby` and `aria-invalid`.
- Disable submit during in-flight requests; show loading state in the button label.

## Loading & Error States (App Router)

```
src/app/services/
  page.tsx
  loading.tsx    # Suspense fallback
  error.tsx      # Error boundary ("use client")
```

- `loading.tsx`: skeleton or spinner matching final layout dimensions.
- `error.tsx`: user-friendly message + retry (`reset` prop).

## Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

Add to `globals.css` if the project uses animations beyond simple hover transitions.

## Focus Styles

Ensure keyboard users can see focus:

```css
:focus-visible {
  outline: 2px solid var(--text-primary);
  outline-offset: 2px;
}
```

Don't remove outlines without a visible replacement.
