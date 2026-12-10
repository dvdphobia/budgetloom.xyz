# Weave Design System (`BudgetLoom`)

**Source of truth:** `app/styles/tokens.css`, `app/styles/base.css`, `app/styles/components.css`, `app/styles/tools.css`, `app/styles/printable.css`, `app/styles/article.css`  
**Component library:** `app/components/ds/`

---

## 1. Color Tokens

Weave uses warm paper neutrals paired with high-contrast forest-emerald primary actions and highlighter-yellow accents. Dark mode automatically follows `prefers-color-scheme: dark` unless overridden via `[data-theme="light" | "dark"]` stored in `localStorage` (`bl-theme`).

### Core Surface, Text, and Brand Tokens

| Token | Light | Dark | Role |
| --- | --- | --- | --- |
| `--bg` | `#FAFAF7` | `#0D1013` | Page canvas |
| `--surface` | `#FFFFFF` | `#151A1F` | Cards, panels, dialogs |
| `--surface-2` | `#F3F3EE` | `#1C2329` | Tinted sections, footer, subtle controls |
| `--border` | `#E3E3DC` | `#2A3239` | Default hairlines and card borders |
| `--border-strong` | `#CFCFC6` | `#3A444D` | Inputs, dashed sponsor frames |
| `--text` | `#14171C` | `#ECEFF2` | Primary copy & headings |
| `--text-muted` | `#4D5560` | `#A9B3BD` | Secondary descriptions & labels |
| `--text-subtle` | `#646B76` | `#8A96A1` | Supporting captions & metadata |
| `--primary` | `#0A7A55` | `#43D69C` | Primary CTA, links, active states |
| `--primary-hover` | `#086445` | `#62E2B0` | Hover state for primary |
| `--primary-soft` | `#E3F4EC` | `#12352A` | Soft accent background |
| `--on-primary` | `#FFFFFF` | `#062A1C` | Text on primary fill |
| `--highlighter` | `#FFD54A` | `#FFD54A` | Marker highlight (always paired with `#14171C`) |
| `--coral` | `#E8552F` | `#FF7854` | Decorative coral accent |
| `--coral-text` | `#B93E1C` | `#FF8A66` | AA coral text |
| `--info` | `#2563EB` | `#7AA7FF` | Informational accent |
| `--danger` | `#B93E1C` | `#FF8A66` | Errors & destructive actions |
| `--warning-text` | `#8A5A00` | `#F6C358` | Warning copy |

### Category Hues

| Category | Light FG / BG | Light Ratio | Dark FG / BG | Dark Ratio |
| --- | --- | --- | --- | --- |
| `budget` | `#0A7A55` / `#E3F4EC` | 4.69:1 | `#43D69C` / `#12352A` | 7.23:1 |
| `debt` | `#B93E1C` / `#FCECE7` | 4.85:1 | `#FF997A` / `#341A14` | 7.74:1 |
| `savings` | `#1D4ED8` / `#E8F0FE` | 5.85:1 | `#8CB4FF` / `#14233C` | 7.55:1 |
| `school` | `#5B3BE0` / `#EFEAFE` | 5.68:1 | `#B6A3FF` / `#21193D` | 7.61:1 |
| `everyday` | `#8A5A00` / `#FDF3DC` | 5.37:1 | `#F6C358` / `#2E230B` | 9.45:1 |
| `study` | `#0E7490` / `#E3F5F9` | 4.77:1 | `#52D1EC` / `#0F2A33` | 8.35:1 |
| `printables` | `#BE185D` / `#FCE9F1` | 5.19:1 | `#F48FB6` / `#361626` | 7.27:1 |

### Core WCAG AA Contrast Verification
- Light `--text` on `--bg`: **17.18:1** | `--text-muted` on `--bg`: **7.21:1** | `--text-subtle` on `--bg`: **5.14:1** | `--text-subtle` on `--surface-2`: **4.83:1**
- Light `--on-primary` on `--primary`: **5.35:1** | `--primary` on `--bg`: **5.11:1** | `#14171C` on `--highlighter`: **12.72:1**
- Dark `--text` on `--bg`: **16.53:1** | `--text-muted` on `--bg`: **8.97:1** | `--text-subtle` on `--surface-2`: **5.26:1** | `--on-primary` on `--primary`: **8.36:1**
- Printable sheet surface (`.pe-preview-viewport`, `.printable-sheet-page`): locked to `color-scheme: light` so paper previews and PDF/PNG exports stay crisp regardless of UI theme.

---

## 2. Typography

Loaded via `next/font/google` (`display: 'swap'`, `latin` subset):
- **Display (`--font-display`):** `Bricolage Grotesque` (weights 600, 700, 800) — used for `h1`, `h2`, and wordmark.
- **UI & Body (`--font-sans`):** `Inter` — used for body copy, controls, `h3`/`h4`, and numeric readouts (`.tabular-nums` applies `font-variant-numeric: tabular-nums`).

| Token | Value |
| --- | --- |
| `--text-xs` | `0.75rem` (12px) |
| `--text-sm` | `0.875rem` (14px) |
| `--text-base` | `1rem` (16px) |
| `--text-lg` | `1.125rem` (18px) |
| `--text-xl` | `1.25rem` (20px) |
| `--text-2xl` | `clamp(1.5rem, 1.3rem + 0.8vw, 1.75rem)` |
| `--text-3xl` | `clamp(1.875rem, 1.5rem + 1.5vw, 2.25rem)` |
| `--text-4xl` | `clamp(2.25rem, 1.7rem + 2.4vw, 3rem)` |
| `--text-5xl` | `clamp(2.75rem, 1.9rem + 3.6vw, 4rem)` |

Body line-height is `1.6`; long-form guide bodies use `1.125rem` (`--text-lg`), `1.75` line-height, and `--measure: 68ch`.

---

## 3. Spacing, Radii, Shadows, and Motion

- **Spacing (4px base):** `--space-1` (`4px`), `--space-2` (`8px`), `--space-3` (`12px`), `--space-4` (`16px`), `--space-5` (`20px`), `--space-6` (`24px`), `--space-8` (`32px`), `--space-10` (`40px`), `--space-12` (`48px`), `--space-16` (`64px`), `--space-20` (`80px`), `--space-24` (`96px`).
- **Radii:** `--radius-xs: 6px`, `--radius-sm: 10px`, `--radius-md: 16px`, `--radius-lg: 24px`, `--radius-pill: 9999px`.
- **Shadows:** `--shadow-1`, `--shadow-2`, `--shadow-3` (dark mode relies primarily on crisp borders `--border` / `--border-strong`).
- **Motion:** `--dur-fast: 120ms`, `--dur-base: 200ms`, `--dur-slow: 320ms`, `--ease: cubic-bezier(0.2, 0.8, 0.2, 1)`. A global `@media (prefers-reduced-motion: reduce)` rule disables transitions and animations. LCP hero headings never animate from `opacity: 0`.

---

## 4. Component Inventory (`app/components/ds/`)

- **Primitives:** `Button` (`primary` | `secondary` | `ghost` | `link`, `sm` | `md` | `lg`), `Input` / `Field`, `Card`, `Chip` (link or `aria-pressed` toggle with category hue support), `Section` / `Container`.
- **Interactive (`'use client'`):** `Tabs` (ARIA tablist), `Modal` (native `<dialog>`), `Toast` (`aria-live="polite"`), `ShareBar`, `ThemeToggle`, `SearchDialog` (lazy-loaded on first open, `/` keyboard shortcut).
- **Content & Layout Shells:** `Breadcrumbs` (single source of `BreadcrumbList` JSON-LD), `FaqList` (`<details>` + `buildFaqSchema`), `ToolShell`, `PrintableShell`, `ArticleLayout`, `PageLayout`.
