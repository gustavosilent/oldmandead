# Architecture — Old Man Dead (OMD)

> This document is the authoritative reference for architectural decisions and structural conventions in this project.
> It is written for human engineers and AI coding agents alike. Every decision recorded here should be respected
> unless a new ADR explicitly supersedes it.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Technology Stack](#2-technology-stack)
3. [Directory Structure](#3-directory-structure)
4. [Architectural Decision Records](#4-architectural-decision-records)
5. [Component Architecture (Atomic Design)](#5-component-architecture-atomic-design)
6. [Component Map](#6-component-map)
7. [Page Assembly](#7-page-assembly)
8. [Design System Versioning](#8-design-system-versioning)
9. [Styling Architecture](#9-styling-architecture)
10. [Composables](#10-composables)
11. [Data Flow](#11-data-flow)
12. [Known Technical Debt](#12-known-technical-debt)

---

## 1. Project Overview

**Old Man Dead (OMD)** is an official band website — a single-page landing experience serving as the primary digital presence for the band. The page covers:

- Hero / brand statement
- Featured merchandise store (static)
- Photo gallery
- News / transmission (newsletter + articles)
- Tour dates
- Footer with navigation and legal links

The project is currently a **static content site with no backend API or CMS integration**. All content lives as typed constants inside Vue organism components. The architecture is explicitly designed to be extended toward a headless CMS (e.g., Contentful, Sanity) without restructuring the component layer.

---

## 2. Technology Stack

| Layer | Technology | Version | Notes |
|-------|-----------|---------|-------|
| Framework | Nuxt | `^4.4.8` | SSR-capable; currently used as SPA/SSG |
| UI Library | Vue | `^3.5.38` | Composition API only |
| Router | vue-router | `^5.1.0` | Nuxt-managed; file-based |
| Styling | Tailwind CSS | `^3.4.19` | Utility-first; token-extended |
| Tailwind Integration | @nuxtjs/tailwindcss | `^6.14.0` | Nuxt module; manages PostCSS pipeline |
| Language | TypeScript | Nuxt-bundled | Strict mode via `.nuxt/tsconfig.*.json` |
| Icons | Material Symbols Outlined | Google CDN | Variable font loaded in `main.css` |
| Fonts | Syne + Plus Jakarta Sans | Google Fonts | Loaded via `@import` in `main.css` |

**Deliberately excluded:**

- No Pinia or Vuex (no shared state needed at this scale)
- No UI component library (Vuetify, PrimeVue, etc.) — design system is custom
- No CSS-in-JS / runtime style injection
- No testing framework (not yet configured)
- No i18n (English-only)

---

## 3. Directory Structure

```
oldmandead/
├── app/                          # Nuxt 4 source directory (srcDir = 'app/')
│   ├── app.vue                   # Root shell: sets html.dark, mounts NuxtLayout + NuxtPage
│   ├── assets/
│   │   └── css/
│   │       └── main.css          # Global styles: font imports, @tailwind directives, component classes
│   ├── composables/
│   │   ├── useParallax.ts        # Scroll-driven translateY effect for hero bg
│   │   └── useScrollReveal.ts    # IntersectionObserver fade-in for cards
│   ├── components/
│   │   ├── atoms/                # Tier 1: primitive, stateless UI units
│   │   │   ├── AppButton.vue
│   │   │   ├── AppIcon.vue
│   │   │   ├── SectionHeading.vue
│   │   │   └── SectionLabel.vue
│   │   ├── molecules/            # Tier 2: compositions of atoms, single-purpose
│   │   │   ├── GalleryCell.vue
│   │   │   ├── MerchCard.vue
│   │   │   ├── NavLink.vue
│   │   │   ├── NewsArticleCard.vue
│   │   │   ├── TourDateRow.vue
│   │   │   └── TransmissionCard.vue   # DEPRECATED — see ADR-009
│   │   └── organisms/            # Tier 3: full sections, own their data and layout
│   │       ├── GallerySection.vue
│   │       ├── HeroSection.vue
│   │       ├── MerchSection.vue
│   │       ├── TheFooter.vue
│   │       ├── TheNavbar.vue
│   │       ├── TourSection.vue
│   │       └── TransmissionSection.vue
│   ├── layouts/
│   │   └── default.vue           # Applies dark background shell, wraps <slot />
│   └── pages/
│       └── index.vue             # Single page: composes all 7 organisms
├── design/
│   ├── v1/                       # Kinetic Noir v1 design reference (archived)
│   │   ├── DESIGN.md
│   │   ├── code.html
│   │   └── screen.png
│   └── revemp/                   # Kinetic Noir v2 design reference (active)
│       ├── DESIGN.md
│       ├── code.html
│       └── screen.png
├── public/
│   ├── favicon.ico
│   └── robots.txt
├── nuxt.config.ts                # Nuxt module config, component registration
├── tailwind.config.ts            # Full design token system
├── tsconfig.json                 # Delegates to .nuxt/tsconfig.*.json
└── package.json
```

### Key path note for agents

Nuxt 4 defaults `srcDir` to `app/`. This means all Vue source files, composables, pages, layouts, and assets live under `app/`. Root-level files (`nuxt.config.ts`, `tailwind.config.ts`, `package.json`) remain at the project root. Tilde (`~`) in imports resolves to `app/`.

---

## 4. Architectural Decision Records

Each ADR follows the format: **Context → Decision → Rationale → Consequences**.

---

### ADR-001: Nuxt 4 as the application framework

**Context:** The project requires a modern Vue-based development environment with fast local DX and the ability to generate a static site or enable SSR in the future.

**Decision:** Use Nuxt 4 (`^4.4.8`) with `compatibilityDate: '2025-07-15'`.

**Rationale:**
- File-based routing eliminates boilerplate router configuration.
- Auto-imports for composables and components eliminate manual imports in `<script setup>`.
- Native SSR/SSG support: the site can be deployed as a static bundle (`nuxt generate`) or as a Node server (`nuxt build`) without code changes.
- `NuxtRouteAnnouncer` provides accessibility for screen readers on route changes at zero cost.
- `devtools: { enabled: true }` gives runtime component inspection during development.

**Consequences:**
- The `app/` srcDir convention must be respected. Do not place Vue source files at the project root.
- `~` alias resolves to `app/` in all imports and config paths.
- Adding new pages is as simple as creating a file under `app/pages/`.

---

### ADR-002: Tailwind CSS 3 over CSS Modules or SCSS

**Context:** The design system (Kinetic Noir) defines a specific set of color tokens, spacing scales, typography scales, and border-radius values that need to be consistently applied across all components.

**Decision:** Use Tailwind CSS 3 via `@nuxtjs/tailwindcss`, with all design tokens expressed as `theme.extend` entries in `tailwind.config.ts`.

**Rationale:**
- A single `tailwind.config.ts` is the **single source of truth** for all design tokens. No token duplication across CSS variables and component files.
- Tailwind utility classes make component styling readable inline — designers and developers can audit a component's visual properties without opening a separate stylesheet.
- `@nuxtjs/tailwindcss` integrates the PostCSS build pipeline automatically; no manual PostCSS or Vite CSS config required.
- Tree-shaking: only used utilities are emitted in the final CSS bundle.
- No runtime CSS-in-JS means zero style-computation overhead in the browser.

**Consequences:**
- All color, spacing, font, and border-radius values must be accessed via Tailwind utility classes (e.g., `bg-background`, `text-on-surface`, `py-xl`).
- Arbitrary values (e.g., `text-[13px]`) are acceptable only when no token exists and a PR comment documents why.
- CSS that cannot be expressed as Tailwind utilities goes in `@layer components` in `main.css`, never in component `<style>` blocks except for Vue transitions.

---

### ADR-003: Atomic Design component architecture

**Context:** The component layer needs a clear taxonomy that tells contributors where to place a new component, how large it should be, and what responsibilities it can hold.

**Decision:** Adopt a three-tier Atomic Design hierarchy: `atoms/` → `molecules/` → `organisms/`.

**Rationale:**

| Tier | Responsibility | Examples |
|------|---------------|---------|
| `atoms/` | Single-purpose, stateless, no child components | `AppButton`, `AppIcon`, `SectionHeading`, `SectionLabel` |
| `molecules/` | Combines atoms, renders one logical unit | `MerchCard`, `TourDateRow`, `GalleryCell`, `NewsArticleCard` |
| `organisms/` | Full page sections; owns layout, data, and calls composables | `HeroSection`, `MerchSection`, `TheNavbar`, `TheFooter` |

The "templates" and "pages" levels from classic Atomic Design are collapsed into Nuxt's native `layouts/` and `pages/` directories.

**Component registration:** `nuxt.config.ts` sets `pathPrefix: false`:

```ts
components: [
  { path: '~/components', pathPrefix: false },
]
```

This strips the directory prefix from auto-imported names. `organisms/TheNavbar.vue` is available as `<TheNavbar>`, not `<OrganismsTheNavbar>`. This is intentional — the tier prefix is a filesystem concern, not a template concern.

**Consequences:**
- A component placed in the wrong tier will still work technically, but it breaks the cognitive contract. Always place by responsibility, not by complexity.
- Atoms must not import molecules or organisms. Molecules must not import organisms.
- The `pages/` layer (currently `index.vue`) is the only layer that assembles organisms.

---

### ADR-004: Dark-only theme — no light mode toggle

**Context:** The Kinetic Noir design system is explicitly dark-mode-first with no defined light palette.

**Decision:** Apply `class="dark"` to the `<html>` element unconditionally, via `useHead` in `app.vue`.

```ts
// app/app.vue
useHead({ htmlAttrs: { class: 'dark' } })
```

Tailwind's `darkMode: 'class'` in `tailwind.config.ts` activates all `dark:` variants only when this class is present.

**Rationale:**
- The design system has no light-mode color tokens. Adding a toggle would require defining an entire parallel palette.
- Forcing dark avoids accidental un-themed states during development (flash of unstyled content on light OS themes).

**Consequences:**
- Do not implement a dark/light toggle without first defining a complete light token set in `tailwind.config.ts` and `DESIGN.md`.
- `dark:` Tailwind variants are available but should only be used if a component genuinely needs to differ from its base dark style.

---

### ADR-005: Material Design 3 color role naming

**Context:** The Kinetic Noir palette was generated following Material Design 3 color role conventions, which provide semantic names that describe *usage* rather than literal color values.

**Decision:** All Tailwind color tokens follow MD3 role naming exactly as defined in `design/revemp/DESIGN.md`.

Key roles used in this project:

| Token | Hex | Usage |
|-------|-----|-------|
| `background` | `#131316` | Page/section background |
| `surface` | `#131316` | Flat surface (same as background here) |
| `surface-container` | `#1f1f22` | Card/container inner background |
| `surface-container-low` | `#1b1b1e` | Slightly lighter section bg (tour section) |
| `surface-container-lowest` | `#0e0e11` | Deepest recessed surface (gallery bg, footer) |
| `on-background` | `#e4e1e6` | Primary text on background |
| `on-surface` | `#e4e1e6` | Text on any surface |
| `on-surface-variant` | `#e7bcbb` | Secondary/muted text |
| `primary` | `#ffb3b3` | Passive accent (links, icons in rest state) |
| `primary-container` | `#e60039` | High-energy accent (active CTA, hover targets) |
| `on-primary-container` | `#fff9f8` | Text on primary-container red backgrounds |
| `outline` | `#ae8787` | Subtle dividers and borders |
| `outline-variant` | `#5d3f3f` | Very subtle borders |

**Rationale:**
- Semantic names insulate templates from color value changes. Updating `#e60039` to a new red requires only a `tailwind.config.ts` change, no template edits.
- Consistent with the design spec, easing handoff between design tools and code.

**Consequences:**
- Never use the word "red" in a class name. Use `primary-container` or `accent-gradient`.
- Never hardcode hex values in Vue templates. Use the token.

---

### ADR-006: Global CSS component classes over scoped styles

**Context:** Certain visual patterns (glass morphism card, gradient button, recessed image container) are reused across many components and cannot be easily expressed as single Tailwind utilities.

**Decision:** Define these as named classes in `app/assets/css/main.css` inside `@layer components`.

Current global component classes:

| Class | Description | Applied to |
|-------|-------------|-----------|
| `.glass-card` | Dark card surface (`#1a1a1e`), 1px translucent border, hover lift + red glow | `MerchCard`, `TourDateRow`, `NewsArticleCard`, `GalleryCell`, newsletter panel |
| `.accent-gradient` | `linear-gradient(135deg, #e60039 0%, #920021 100%)` | Primary CTA buttons, Tickets button |
| `.inner-recess` | Recessed dark container (`#0f0f12`) with inset shadow | Product image wrappers in `MerchCard` |
| `.text-glow` | `text-shadow` with 15px red bloom | Display titles (optional, used sparingly) |
| `.image-zoom-container` | Scales child `<img>` on hover | Wrapper pattern for zoom-on-hover images |

**Scoped styles exception:** `<style scoped>` is acceptable only for Vue `<Transition>` keyframe/animation rules that cannot be expressed with Tailwind utilities (e.g., the `.slide-down-enter-active` in `TheNavbar.vue`).

**Consequences:**
- Before adding a new global class, check if the pattern can be expressed with Tailwind utilities or a combination of existing classes.
- Removed in v2 revamp (do not reintroduce): `.glass-panel`, `.btn-primary`, `.btn-secondary`, `.glow-hover`, `.list-row`.

---

### ADR-007: Composables for DOM-interaction logic

**Context:** The hero section requires a scroll-driven parallax effect on a DOM element. Multiple sections require an IntersectionObserver scroll-reveal pattern.

**Decision:** Extract DOM-interaction logic into composables in `app/composables/`.

| Composable | Purpose | Returns |
|-----------|---------|---------|
| `useParallax(factor?)` | Translates a `ref`'d element vertically at `scrollY × factor` | `{ targetRef }` |
| `useScrollReveal()` | Attaches IntersectionObserver to `[data-reveal]` children of a container | `{ containerRef }` |

Both composables are auto-imported by Nuxt throughout the `app/` directory.

**Rationale:**
- Logic is reusable across organisms without copy-paste.
- Lifecycle cleanup (`removeEventListener`, `observer.disconnect()`) is self-contained inside each composable — consuming components cannot forget to clean up.
- Testable in isolation (the function only needs a mocked `ref` and `window`).

**Consequences:**
- Any new scroll-driven or DOM-observation behavior must be implemented as a composable, not inline in an organism's `onMounted`.
- Composable files use named exports (not `export default`).
- Cleanup must always be registered via `onUnmounted` inside the `onMounted` closure so it has access to the listener/observer reference.

---

### ADR-008: Static data as typed constants in organisms

**Context:** The project has no backend API or CMS integration yet. Content (merch items, tour dates, news articles) needs to live somewhere.

**Decision:** Define content as typed `const` arrays inside the organism's `<script setup>`. Do not use Pinia, external JSON files, or async `useFetch` calls.

Example pattern:

```ts
// Inside MerchSection.vue <script setup>
const items = [
  { name: 'Classic Tee', price: '$35.00', category: 'Apparel', imageSrc: '...', imageAlt: '...' },
  // ...
]
```

**Rationale:**
- Zero infrastructure overhead for a static content site.
- TypeScript infers the shape of each item; incorrect prop usage is caught at build time.
- The content is co-located with the component that renders it — easy to find and edit.
- Migration path to a CMS is straightforward: replace the `const` array with a `const { data } = await useFetch(...)` call; the template and child components remain unchanged because they receive the same prop shapes.

**Consequences:**
- When a CMS is introduced, each organism's data `const` becomes the fetch call. Do not pre-abstract this — YAGNI applies until CMS integration is scoped.
- Images are currently hosted on an external Google CDN (prototype URLs). Before production launch, these must be replaced with self-hosted or CDN-backed assets in `public/` or an asset pipeline.

---

### ADR-009: TransmissionCard.vue deprecation (v1 remnant)

**Context:** The v1 design used a bento-grid layout in the Transmission section, rendered via `TransmissionCard.vue`. The v2 revamp replaced this with a newsletter form + `NewsArticleCard.vue` horizontal cards.

**Decision:** `TransmissionCard.vue` is retained in the codebase but is not used by any page or organism. It is a deprecated v1 artifact.

**Consequences:**
- Do not add new usages of `TransmissionCard.vue`.
- It should be deleted in a future cleanup PR once the v1-to-v2 migration is confirmed stable.
- `NavLink.vue` is similarly unused (organisms render nav links inline). Candidates for deletion.

---

## 5. Component Architecture (Atomic Design)

### Tier 1 — Atoms

Atoms are the smallest building blocks. They have no child components, accept simple props, and render a single HTML element or a trivially composed group of elements.

**Rules for atoms:**
- Must be reusable across multiple molecules or organisms.
- Must not hold state beyond what is needed for their own micro-interaction (e.g., `v-model` on an input is acceptable; scroll state is not).
- Must not call composables.
- Must not contain layout/positioning styles (`absolute`, `flex`, `grid`); those belong to the consuming parent.

### Tier 2 — Molecules

Molecules are compositions of atoms (or raw HTML) that represent a single, self-contained UI unit.

**Rules for molecules:**
- Render exactly one logical content unit (one card, one row, one cell).
- Accept props for all their variable content.
- May use `data-reveal` attribute for scroll animation — the parent organism provides the `containerRef`.
- Must not call composables.
- Must not hold business-logic state; they are presentation-only.

### Tier 3 — Organisms

Organisms are full page sections. They own their layout, data, and behavior.

**Rules for organisms:**
- May call composables (e.g., `useScrollReveal`, `useParallax`).
- Own the static content data for their section.
- Are composed only in `pages/index.vue` (or a future `pages/` file).
- Must have a semantic `<section>` root with an `id` attribute if they appear in navigation.
- Singletons that appear once per page use the `The` prefix (`TheNavbar`, `TheFooter`).

---

## 6. Component Map

### Atoms

#### `AppButton.vue`
```
Props:
  variant?:  'gradient' | 'secondary' | 'outline'  (default: 'gradient')
  href?:     string        — renders as <a> when provided
  type?:     'button' | 'submit'  (default: 'button')
  disabled?: boolean       (default: false)
Slots: default
Behavior: polymorphic — <a> if href present, else <button>
```

#### `AppIcon.vue`
```
Props:
  name:   string   — Material Symbols icon name (e.g., 'arrow_forward')
  size?:  'sm' | 'md' | 'lg'
Renders: <span class="material-symbols-outlined"> with aria-hidden="true"
```

#### `SectionHeading.vue`
```
Props:
  center?:  boolean  (default: false)
  eyebrow?: string   — small uppercase label rendered above the h2
Slots: default (h2 content)
Renders: optional eyebrow <span> + <h2 class="font-headline-lg ...">
```

#### `SectionLabel.vue`
```
Props:
  text: string
Renders: <span> with primary color, uppercase, JetBrains Mono-style tracking
Note: Largely superseded by SectionHeading's eyebrow prop in v2. Retained for compatibility.
```

---

### Molecules

#### `MerchCard.vue`
```
Props:
  name:         string
  price:        string
  category?:    string   — small label above name (e.g., 'Apparel', 'Vinyl')
  imageSrc?:    string
  imageAlt?:    string
Attributes: data-reveal (triggers scroll reveal from parent containerRef)
Behavior: image scales 110% on group-hover; "Add to Cart" button at bottom
```

#### `TourDateRow.vue`
```
Props:
  date:     string   — e.g., 'NOV 12'
  city:     string   — e.g., 'BERLIN, DE'
  venue:    string   — e.g., 'COLUMBIAHALLE'
  detail?:  string   — e.g., 'WITH SPECIAL GUESTS'
  soldOut?: boolean
Behavior: gradient Tickets button when not soldOut; disabled <span> "SOLD OUT" when soldOut
```

#### `GalleryCell.vue`
```
Props:
  imageSrc?:  string
  imageAlt?:  string
  colSpan?:   1 | 2   (default: 1)
  rowSpan?:   1 | 2   (default: 1)
  aspect?:    string  — Tailwind aspect class (default: 'aspect-square')
Attributes: data-reveal
Behavior: <img> scales + brightness-110 on group-hover; fallback <div> when no imageSrc
```

#### `NewsArticleCard.vue`
```
Props:
  date:       string   — display date string (e.g., 'October 14, 2024')
  headline:   string
  excerpt:    string
  href?:      string   (default: '#')
  imageSrc?:  string   — renders left-column image if provided
  imageAlt?:  string
Attributes: data-reveal
Behavior: horizontal card layout on md+; image column is optional and left-aligned
```

#### `NavLink.vue`
```
Props:
  href:    string
  active?: boolean
Slots: default
Note: Currently not used by any organism — TheNavbar renders nav links inline.
      Retained as a utility; consider using for future nav refactor.
```

#### `TransmissionCard.vue` ⚠️ DEPRECATED
```
Props: size ('lg'|'sm'), label, title, body?, imageSrc?
Status: Not used. Scheduled for deletion. Do not add new usages.
```

---

### Organisms

#### `TheNavbar.vue`
```
State:  isScrolled (ref<boolean>), mobileOpen (ref<boolean>)
Data:   navLinks array — labels and hrefs for desktop + mobile menu
Behavior:
  - Fixed position, z-50, backdrop-blur
  - Adds shadow-xl on scroll > 50px
  - Mobile menu with slide-down Transition
  - accent-gradient TICKETS button (desktop only in current build)
No props (singleton)
```

#### `HeroSection.vue`
```
Composable: useParallax(0.4) → targetRef bound to hero bg div
Content:    heroImageSrc (Google CDN URL), eyebrow text, h1, CTA button, social icons row
Behavior:   Full-screen (h-screen), overflow-hidden, parallax bg with gradient overlay
No props (singleton)
```

#### `MerchSection.vue`
```
Composable: useScrollReveal() → containerRef bound to <section>
Data:       items[] — 4 products (Classic Tee, Silence Remains LP, Nocturnal Hoodie, Standard Beanie)
Layout:     4-col grid on lg, 2-col on sm, 1-col on mobile
Section id: #merch
```

#### `GallerySection.vue`
```
Composable: useScrollReveal() → containerRef bound to <section>
Data:       images[] — 4 entries with colSpan/rowSpan for asymmetric grid
Layout:     4-col grid with auto-rows; large cell is 2×2
Section id: #gallery
```

#### `TransmissionSection.vue`
```
State:   email (ref<string>) — newsletter input v-model
Data:    articles[] — 2 news items
Layout:  12-col grid: 4-col left (heading + newsletter), 8-col right (news cards)
Section id: #transmission
```

#### `TourSection.vue`
```
Data:   dates[] — 3 shows (Berlin NOV 12, London NOV 15 sold out, Paris NOV 18)
Layout: space-y-xs stacked TourDateRow components
Extras: Archive + Track on Bandsintown header buttons (placeholder hrefs)
Section id: #tour
```

#### `TheFooter.vue`
```
Data: navLinks[], legalLinks[], socialIcons[]
Layout: 3-col grid (brand+tagline | navigation | legal) + bottom bar (copyright + icons)
No props (singleton)
```

---

## 7. Page Assembly

`app/pages/index.vue` is the single page. It composes all organisms in this order:

```
<main class="flex-grow">
  <TheNavbar />        ← fixed overlay, z-50
  <HeroSection />      ← full-screen (h-screen)
  <MerchSection />     ← id="merch"
  <GallerySection />   ← id="gallery", bg-surface-container-lowest
  <TransmissionSection /> ← id="transmission"
  <TourSection />      ← id="tour", bg-surface-container-low
  <TheFooter />        ← bg-surface-container-lowest
</main>
```

The `default.vue` layout wraps `<slot />` in a `div` with dark mode baseline classes. `app.vue` wraps everything in `<NuxtLayout>` + `<NuxtPage>` and sets `html.dark`.

Navigation anchor links (`#merch`, `#gallery`, `#transmission`, `#tour`) map to the `id` attributes on each organism's root `<section>`. `html { scroll-behavior: smooth }` in `main.css` enables smooth scroll.

---

## 8. Design System Versioning

Two design reference versions are preserved in `design/`:

### v1 — Kinetic Noir (Brutalist)
**Path:** `design/v1/`

| Property | Value |
|----------|-------|
| Fonts | Geist (headers) + JetBrains Mono (labels) |
| Primary accent | `#ff003c` |
| Background | `#131313` |
| Corner radius | 0px (brutalist / sharp) |
| Card style | `.glass-panel` — flat, no lift |
| Button style | Solid fill (`.btn-primary`) or outline (`.btn-secondary`) |
| Typography scale | `display-lg`, `headline-lg`, `body-md`, `label-sm` |
| Spacing unit | 4px |

### v2 — Kinetic Noir (Professional Techno-Noir) — **Active**
**Path:** `design/revemp/`

| Property | Value |
|----------|-------|
| Fonts | Syne (headers) + Plus Jakarta Sans (body/labels) |
| Primary accent | `#e60039` (deeper, more premium) |
| Background | `#131316` (slight blue-black tint) |
| Corner radius | 2px default, 4–8px for cards (soft, architectural) |
| Card style | `.glass-card` — hover lift + red border glow |
| Button style | `accent-gradient` (135° red gradient) |
| Typography scale | `headline-xl`, `headline-lg`, `headline-md`, `body-lg`, `body-md`, `label-sm` |
| Spacing unit | 8px base |

**The active codebase implements v2.** `design/v1/` is an archived reference only.

---

## 9. Styling Architecture

### Layer order in `main.css`

```
@import (fonts)         ← Google Fonts: Syne, Plus Jakarta Sans, Material Symbols
@tailwind base          ← Tailwind reset + base styles
@tailwind components    ← @layer components (custom classes)
@tailwind utilities     ← all utility classes
```

### `@layer base` rules

- `html`: `scroll-behavior: smooth`
- `body`: `background-color: #131316`, color, `antialiased`, `flex`, `overflow-x-hidden`
- `::selection`: red accent background
- `.material-symbols-outlined`: variable font settings, `inline-block`, `vertical-align: middle`
- Custom scrollbar: 6px width, `#353438` thumb, `#e60039` thumb on hover

### `@layer components` rules

See ADR-006 for the class list and purposes.

### What NOT to do

- Do not use `@apply` to recreate entire Tailwind utility chains — compose utilities directly in templates.
- Do not use `<style scoped>` for anything other than Vue transition classes.
- Do not add `!important` to override Tailwind — use a higher specificity selector or a new component class.

---

## 10. Composables

### `useScrollReveal()`

**File:** `app/composables/useScrollReveal.ts`

**Pattern:** Parent organism binds `containerRef` to its root element. The composable queries all `[data-reveal]` descendants on mount, adds `opacity-0 translate-y-4` to each, and registers an `IntersectionObserver` that removes those classes (adding `opacity-100 translate-y-0`) when 10% of the element is visible. Each element is unobserved after first intersection (fire-once).

**Usage:**
```ts
// In organism <script setup>
const { containerRef } = useScrollReveal()
// In template
<section ref="containerRef">
  <MerchCard data-reveal ... />
</section>
```

**Currently applied in:** `MerchSection`, `GallerySection`

---

### `useParallax(factor = 0.4)`

**File:** `app/composables/useParallax.ts`

**Pattern:** The consuming component binds `targetRef` to a DOM element. On scroll, the element's `style.transform` is set to `translateY(scrollY × factor)`, creating a depth illusion. The scroll listener is registered with `{ passive: true }` for performance.

**Usage:**
```ts
// In organism <script setup>
const { targetRef } = useParallax(0.4)
// In template
<div ref="targetRef" class="absolute inset-0 ...">
```

**Currently applied in:** `HeroSection` (hero background image)

---

## 11. Data Flow

The current data flow is entirely static and unidirectional:

```
tailwind.config.ts (tokens)
        │
        ▼
main.css (@layer components + @tailwind)
        │
        ▼
Organisms (static const data)
        │
        ▼
Molecules (receive props)
        │
        ▼
Atoms (receive props)
        │
        ▼
Rendered HTML
```

There is no reactive global state, no event bus, and no server communication. When CMS integration is added, the data entry point will be at the organism level (replacing `const items = [...]` with `const { data: items } = await useFetch(...)`), and nothing below the organism layer will need to change.

---

## 12. Known Technical Debt

| ID | Issue | Severity | Resolution Path |
|----|-------|----------|----------------|
| TD-001 | `TransmissionCard.vue` is unused (v1 artifact) | Low | Delete in a cleanup PR |
| TD-002 | `NavLink.vue` is unused; `TheNavbar` renders links inline | Low | Delete or refactor navbar to use it |
| TD-003 | All product/gallery images are Google CDN URLs (prototype) | High | Replace with self-hosted or CDN assets before production |
| TD-004 | No test suite configured | Medium | Add Vitest + Vue Test Utils; composables are the first target |
| TD-005 | `SectionLabel.vue` is superseded by `SectionHeading`'s `eyebrow` prop | Low | Remove usages and delete |
| TD-006 | Static content in organisms couples content and presentation | Medium | CMS integration when content management is needed |
| TD-007 | No `.env` / environment variable system | Low | Add when any API key or endpoint is introduced |
