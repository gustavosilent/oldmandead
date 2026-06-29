# Coding Standards — Old Man Dead (OMD)

> This document defines the conventions, patterns, and rules that govern every file in this codebase.
> It applies to human engineers and AI coding agents alike.
> When in doubt: match what already exists. When adding something new: follow these rules precisely.

---

## Table of Contents

1. [File Naming and Location](#1-file-naming-and-location)
2. [Vue Component Structure](#2-vue-component-structure)
3. [TypeScript Conventions](#3-typescript-conventions)
4. [Template Conventions](#4-template-conventions)
5. [Tailwind CSS Usage](#5-tailwind-css-usage)
6. [Global CSS Classes](#6-global-css-classes)
7. [Composable Conventions](#7-composable-conventions)
8. [Component Prop Design](#8-component-prop-design)
9. [Scroll Interaction Patterns](#9-scroll-interaction-patterns)
10. [Section IDs and Navigation](#10-section-ids-and-navigation)
11. [Image Handling](#11-image-handling)
12. [Accessibility](#12-accessibility)
13. [Anti-Patterns — Do Not Do These](#13-anti-patterns--do-not-do-these)
14. [Adding New Components — Checklist](#14-adding-new-components--checklist)
15. [Quick Reference — Token Cheatsheet](#15-quick-reference--token-cheatsheet)

---

## 1. File Naming and Location

### Component files

| Tier | Directory | Naming pattern | Examples |
|------|-----------|---------------|---------|
| Atom | `app/components/atoms/` | PascalCase | `AppButton.vue`, `AppIcon.vue` |
| Molecule | `app/components/molecules/` | PascalCase, two words | `MerchCard.vue`, `TourDateRow.vue` |
| Organism | `app/components/organisms/` | PascalCase; singletons prefixed with `The` | `TheNavbar.vue`, `HeroSection.vue` |

**Rules:**
- One component per file. No barrel exports.
- File name must match the component's template usage exactly (PascalCase).
- Singletons — components that appear exactly once per page — use the `The` prefix: `TheNavbar`, `TheFooter`. All other organisms use a descriptive `NounSection` pattern.
- Atoms are named `App` + noun when they are generic wrappers (`AppButton`, `AppIcon`) or noun-only when they are content-specific (`SectionHeading`, `SectionLabel`).

### Composable files

- Location: `app/composables/`
- Named: camelCase with `use` prefix: `useScrollReveal.ts`, `useParallax.ts`
- One composable per file.

### Pages and layouts

- `app/pages/index.vue` — the only page. New pages follow `app/pages/<name>.vue`.
- `app/layouts/default.vue` — the only layout.

### Assets

- `app/assets/css/main.css` — the only CSS entry point. Do not create additional `.css` files.

---

## 2. Vue Component Structure

Every component must follow this internal structure order:

```vue
<script setup lang="ts">
// 1. Props declaration (always first)
// 2. Composable calls
// 3. Reactive state (ref, reactive, computed)
// 4. Lifecycle hooks (onMounted, onUnmounted)
// 5. Methods / event handlers
// 6. Static data constants (if organism)
</script>

<template>
  <!-- Single root element -->
</template>

<!-- <style scoped> ONLY for Vue transition classes -->
```

### Script section rules

- Always use `<script setup lang="ts">`. Never use Options API or `defineComponent`.
- Props must be declared before any other `const` or `ref`.
- Static data arrays (e.g., `const items = [...]`) are declared after all reactive state and lifecycle hooks.
- Never use `import` statements — Nuxt auto-imports Vue primitives (`ref`, `computed`, `onMounted`), all composables from `app/composables/`, and all components from `app/components/`.

### Template section rules

- Single root element always (Vue 3 allows fragments, but this project uses single roots for layout predictability).
- Opening `<template>` must not have any attributes.

### Style section rules

- Use `<style scoped>` only for Vue transition animation classes.
- Never duplicate Tailwind utility logic in `<style scoped>`.
- Never use unscoped `<style>` in a component — all global styles live in `main.css`.

### Concrete example — minimal atom

```vue
<script setup lang="ts">
withDefaults(defineProps<{
  name: string
  size?: 'sm' | 'md' | 'lg'
}>(), {
  size: 'md',
})
</script>

<template>
  <span
    class="material-symbols-outlined select-none"
    :class="{ 'text-sm': size === 'sm', 'text-lg': size === 'md', 'text-3xl': size === 'lg' }"
    aria-hidden="true"
  >{{ name }}</span>
</template>
```

### Concrete example — organism with composable and data

```vue
<script setup lang="ts">
// 1. Composable
const { containerRef } = useScrollReveal()

// 2. Static data
const items = [
  { name: 'Classic Tee', price: '$35.00', category: 'Apparel' },
]
</script>

<template>
  <section id="merch" ref="containerRef">
    <MerchCard
      v-for="item in items"
      :key="item.name"
      v-bind="item"
    />
  </section>
</template>
```

---

## 3. TypeScript Conventions

### Props

Always use `defineProps` with an explicit TypeScript generic. Never use the array or object runtime syntax from Options API.

**Correct:**
```ts
const props = defineProps<{
  name: string
  price: string
  category?: string
  soldOut?: boolean
}>()
```

**With defaults — use `withDefaults`:**
```ts
withDefaults(defineProps<{
  variant?: 'gradient' | 'secondary' | 'outline'
  disabled?: boolean
}>(), {
  variant: 'gradient',
  disabled: false,
})
```

**Incorrect (never do this):**
```ts
defineProps(['name', 'price'])              // ❌ no types
defineProps({ name: String, price: String }) // ❌ Options API runtime validation
```

### Typing reactive state

```ts
const isScrolled = ref(false)              // ✅ inferred as ref<boolean>
const email = ref('')                       // ✅ inferred as ref<string>
const containerRef = ref<HTMLElement | null>(null)  // ✅ explicit for DOM refs
```

### Typed arrays (in organisms)

Always let TypeScript infer the type from the literal array. Do not annotate with a loose type like `any[]` or `object[]`.

```ts
// ✅ TypeScript infers the full item shape
const items = [
  { name: 'Classic Tee', price: '$35.00', category: 'Apparel', imageSrc: '...', imageAlt: '...' },
]

// ❌ Avoid — loses type information
const items: any[] = [...]
```

### Emit declarations

If a component emits events (currently none in this project), declare with typed generic:

```ts
const emit = defineEmits<{
  close: []
  select: [id: string]
}>()
```

### Avoid type assertions

```ts
// ❌ Avoid
const el = document.querySelector('#hero') as HTMLElement

// ✅ Prefer null checks
const el = document.querySelector<HTMLElement>('#hero')
if (!el) return
```

---

## 4. Template Conventions

### `v-for` always has `:key`

```html
<!-- ✅ -->
<MerchCard v-for="item in items" :key="item.name" ... />

<!-- ❌ -->
<MerchCard v-for="item in items" ... />
```

The key must be a stable, unique identifier from the data — never the loop index.

### `v-if` and `v-for` never on the same element

```html
<!-- ❌ Never -->
<li v-for="item in items" v-if="item.active" :key="item.id">...</li>

<!-- ✅ Wrap in a template -->
<template v-for="item in items" :key="item.id">
  <li v-if="item.active">...</li>
</template>
```

### Boolean props — use shorthand

```html
<!-- ✅ -->
<SectionHeading center>Gallery</SectionHeading>
<TourDateRow :sold-out="show.soldOut" ... />

<!-- ❌ Verbose -->
<SectionHeading :center="true">Gallery</SectionHeading>
```

### Conditional classes — use array syntax

```html
<!-- ✅ Array syntax for conditional classes -->
:class="[
  'base-class always-applied',
  condition && 'conditionally-applied',
  variant === 'gradient' && 'accent-gradient text-white',
]"

<!-- ❌ Avoid string concatenation -->
:class="'base ' + (condition ? 'active' : '')"

<!-- ✅ Object syntax is fine for simple single-condition cases -->
:class="{ 'opacity-50': disabled }"
```

### Prop kebab-case in templates

Vue auto-converts PascalCase props to kebab-case in templates. Always use kebab-case in templates:

```html
<!-- ✅ -->
<MerchCard :image-src="item.imageSrc" :image-alt="item.imageAlt" />

<!-- ❌ -->
<MerchCard :imageSrc="item.imageSrc" :imageAlt="item.imageAlt" />
```

### Event handlers — inline vs method

For trivial one-liners, inline handlers are fine:

```html
<button @click="mobileOpen = !mobileOpen">...</button>
```

For anything requiring more than one expression, extract to a named function in `<script setup>`.

### `v-bind` shorthand for spreading prop objects

When all props of a child component exactly match an object's properties, use `v-bind`:

```html
<MerchCard v-for="item in items" :key="item.name" v-bind="item" />
```

Only use this when the object shape matches the component's props exactly — otherwise list props individually for clarity.

### Template comments

HTML comments (`<!-- -->`) are acceptable for section labels in organisms. Do not use them to comment out code — delete unused code.

---

## 5. Tailwind CSS Usage

### Token-first principle

Always use a design token class before reaching for an arbitrary value.

```html
<!-- ✅ Token -->
<div class="bg-background text-on-surface py-xl px-margin-desktop">

<!-- ❌ Arbitrary — only if no token exists -->
<div class="bg-[#131316] text-[#e4e1e6] py-[80px] px-[48px]">
```

### When arbitrary values are acceptable

Arbitrary values are allowed **only** when:
1. No design token covers the needed value, AND
2. The value appears only once in the codebase

Document the reason with a comment in the same file:

```html
<!-- Headline display size: no xl token covers 120px on desktop -->
<h1 class="text-[64px] md:text-[120px]">OLD MAN DEAD</h1>
```

### `@apply` — restricted to `main.css` only

`@apply` must only appear inside `@layer components {}` in `app/assets/css/main.css`. It must never appear in `<style scoped>` inside a `.vue` file.

```css
/* ✅ In main.css */
@layer components {
  .glass-card {
    background: #1a1a1e;
    border: 1px solid rgba(255, 255, 255, 0.08);
  }
}

/* ❌ In a .vue file */
<style scoped>
.my-card { @apply bg-surface-container; }
</style>
```

### Dynamic class generation — do not construct class strings at runtime

Tailwind's purge step scans source files for complete class names. Dynamically constructed class strings are not detected and will be absent from the production bundle.

```ts
// ❌ WRONG — Tailwind cannot scan this
const colorClass = `text-${color}-500`

// ✅ CORRECT — map complete class names
const colorMap = {
  primary: 'text-primary',
  secondary: 'text-secondary',
}
const colorClass = colorMap[color]
```

This rule applies to all computed or conditional class strings.

### Responsive prefix order

When stacking responsive prefixes, order from smallest to largest:

```html
<!-- ✅ -->
<div class="grid-cols-1 sm:grid-cols-2 md:grid-cols-4">

<!-- ❌ Out of order -->
<div class="md:grid-cols-4 grid-cols-1 sm:grid-cols-2">
```

### Spacing token map

| Token | Value | Usage |
|-------|-------|-------|
| `xs` | 4px | Tight gaps between inline elements |
| `sm` | 12px | Button padding, small gaps |
| `md` | 24px | Standard component padding, card gaps |
| `lg` | 48px | Section internal spacing |
| `xl` | 80px | Section vertical padding (`py-xl`) |
| `gutter` | 24px | Grid column gaps |
| `margin-mobile` | 16px | Horizontal page margin on mobile |
| `margin-desktop` | 48px | Horizontal page margin on desktop |

---

## 6. Global CSS Classes

Three custom classes defined in `@layer components` in `main.css`. Understand their contract before using them.

### `.glass-card`

**What it does:** Applies the standard card surface with glassmorphism-adjacent styling.

```css
background: #1a1a1e;
border: 1px solid rgba(255, 255, 255, 0.08);
transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
/* On hover: */
border-color: #e60039;
transform: translateY(-2px);
box-shadow: 0 20px 40px -20px rgba(230, 0, 57, 0.15);
```

**Use on:** any card, panel, or container that holds content and should respond to hover.

**Do not use on:** layout wrappers, section backgrounds, or elements that should not lift on hover. Use `bg-surface-container` directly for non-interactive containers.

**Note:** `.glass-card` includes a `:hover` rule that lifts the element. If you apply it to a non-hoverable container, add `pointer-events-none` or override with `hover:transform-none`.

---

### `.accent-gradient`

**What it does:** Applies the primary CTA button gradient.

```css
background: linear-gradient(135deg, #e60039 0%, #920021 100%);
```

**Use on:** primary call-to-action buttons, the Tickets button.

**Do not use on:** badges, borders, or text. Use `text-primary-container` or `bg-primary-container` for those.

**Companion classes typically paired with it:**
```html
<button class="accent-gradient text-white font-bold font-label-sm text-label-sm tracking-widest px-xl py-md hover:opacity-90 transition-opacity active:scale-95">
```

---

### `.inner-recess`

**What it does:** Creates a visually "pressed-in" container for product images.

```css
background: #0f0f12;
box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.5);
```

**Use on:** image containers inside `MerchCard` or similar product presentation cards.

**Do not use on:** general containers or section backgrounds.

---

### `.text-glow`

**What it does:** Adds a subtle red text shadow bloom.

```css
text-shadow: 0 0 15px rgba(230, 0, 57, 0.3);
```

**Use on:** hero display text or large red headings where a halo effect is appropriate.

**Use sparingly** — reserved for single high-emphasis moments per page.

---

### Removed classes — do NOT use these

These classes existed in v1 and have been removed. They will not produce the intended styles and may produce no styles at all.

| Removed class | Replacement |
|--------------|-------------|
| `.glass-panel` | `.glass-card` |
| `.btn-primary` | `.accent-gradient` + Tailwind text/padding utilities |
| `.btn-secondary` | `border border-white/10 text-on-background` |
| `.glow-hover` | `hover:drop-shadow-[0_0_8px_rgba(255,0,60,0.8)]` |
| `.list-row` | `hover:bg-white/5 transition-all` on `.glass-card` |

---

## 7. Composable Conventions

### Structure rules

Every composable must follow this pattern:

```ts
// Named export (not default)
export function useMyComposable(param = defaultValue) {
  // 1. Refs that will be returned
  const myRef = ref<HTMLElement | null>(null)

  // 2. onMounted: setup + inline onUnmounted cleanup
  onMounted(() => {
    const el = myRef.value
    if (!el) return  // ← always guard against null ref

    const handler = () => { /* ... */ }
    window.addEventListener('event', handler, { passive: true })

    // Cleanup registered inside onMounted so handler is in closure scope
    onUnmounted(() => window.removeEventListener('event', handler))
  })

  // 3. Return an object of refs (never return bare values)
  return { myRef }
}
```

### Rules

1. **Named export only.** Never `export default function`.
2. **One responsibility per composable.** If you need both parallax and scroll reveal, call both composables separately in the organism.
3. **Always return an object**, even if it contains only one item. This enables destructuring with renaming: `const { myRef: sectionRef } = useMyComposable()`.
4. **Guard null refs.** DOM `ref`s are `null` on the server. Always check `if (!el) return` before accessing `.value` on a DOM ref inside `onMounted`.
5. **Passive scroll listeners.** Always pass `{ passive: true }` when registering scroll event listeners. This prevents forced synchronous layout and eliminates console warnings.
6. **Register cleanup inside `onMounted`.** This ensures the handler reference (which may be a closure) is accessible at cleanup time. Do not call `onUnmounted` at the composable's top level.
7. **JSDoc the `factor`/parameter.** Document any numeric tuning parameter with a JSDoc comment explaining its unit and default.

### Current composables

#### `useScrollReveal()`

Automatically adds `opacity-0 translate-y-4` to `[data-reveal]` children and removes them on viewport entry.

- The organism binds `containerRef` to its root element.
- Child components (molecules) must have `data-reveal` attribute on their root element.
- Each child is unobserved after first intersection — the animation fires once.
- `threshold: 0.1` — fires when 10% of the element is visible.

#### `useParallax(factor = 0.4)`

Translates `targetRef` element at `scrollY × factor` pixels.

- `factor = 0.4` means the element moves at 40% of the page scroll speed.
- Bind `targetRef` to the element that should move (typically an `absolute`-positioned background).
- The element must have `overflow: hidden` on its parent to avoid content bleeding.

---

## 8. Component Prop Design

### Prefer primitive props over object props

```ts
// ✅ Primitives — easy to validate, easy to stub in tests
defineProps<{ name: string; price: string; category?: string }>()

// ❌ Object prop — hides the actual shape, harder to validate
defineProps<{ product: Product }>()
```

Exception: when a molecule receives a complex nested object from a CMS, object props are acceptable if the type is explicitly declared in a shared types file.

### Optional props must have defaults

All optional props must either use `withDefaults` or have a template-level fallback:

```ts
// ✅ withDefaults
withDefaults(defineProps<{ size?: 'sm' | 'md' | 'lg' }>(), { size: 'md' })

// ✅ Template fallback
<img :alt="imageAlt || name" />
```

### Prop naming — nouns for content, adjectives for behavior

```ts
// ✅ Content props are nouns
name: string
imageSrc: string
date: string

// ✅ Behavior props are adjectives or booleans
soldOut: boolean
center: boolean
disabled: boolean

// ❌ Verbs as prop names
doSoldOut: boolean  // wrong
```

### Do not use prop for styling variants that break design system rules

If a prop would allow the component to render outside the design system (e.g., allowing an arbitrary color), reject it. Components enforce the design system — they are not generic HTML wrappers.

```ts
// ❌ Do not add
color?: string    // allows arbitrary colors

// ✅ Constrain to defined variants
variant?: 'gradient' | 'secondary' | 'outline'
```

---

## 9. Scroll Interaction Patterns

### Passive event listeners

All `window` scroll listeners must use `{ passive: true }`:

```ts
// ✅
window.addEventListener('scroll', handler, { passive: true })

// ❌ Causes browser performance warnings
window.addEventListener('scroll', handler)
```

### IntersectionObserver pattern

Standard pattern used in `useScrollReveal`:

```ts
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // apply visible state
        observer.unobserve(entry.target) // fire-once
      }
    })
  },
  { threshold: 0.1 },
)
```

Always call `observer.disconnect()` in cleanup.

### `data-reveal` attribute contract

Any element that should animate in on scroll must:
1. Have `data-reveal` attribute on its root element.
2. Be a descendant of the element bound to `containerRef` from `useScrollReveal`.

```html
<!-- Organism -->
<section ref="containerRef">
  <!-- Molecule with data-reveal on its root -->
  <MerchCard data-reveal ... />
</section>
```

Do not add `transition-all duration-700 opacity-0 translate-y-4` manually — `useScrollReveal` applies these classes programmatically on mount.

---

## 10. Section IDs and Navigation

Every organism section that appears in navigation links must have a matching `id` on its root element:

| Organism | Section ID | Nav href |
|----------|-----------|---------|
| `MerchSection` | `id="merch"` | `#merch` |
| `GallerySection` | `id="gallery"` | `#gallery` |
| `TransmissionSection` | `id="transmission"` | `#transmission` |
| `TourSection` | `id="tour"` | `#tour` |

`TheNavbar` and `TheFooter` do not need section IDs. The hero section does not need an ID — clicking "OMD" in the navbar links to `#` (top of page).

`html { scroll-behavior: smooth }` in `main.css` makes all anchor scroll animations smooth without JavaScript.

When adding a new section that should be navigable:
1. Add `id="my-section"` to the organism's root `<section>`.
2. Add the link to `TheNavbar`'s `navLinks` array.
3. Add the link to `TheFooter`'s `navLinks` array.

---

## 11. Image Handling

### Always provide `alt` text

```html
<!-- ✅ -->
<img :src="imageSrc" :alt="imageAlt || name" />

<!-- ❌ -->
<img :src="imageSrc" />
```

For decorative images where alt is genuinely empty, use `alt=""` explicitly.

### Always use `object-cover` in constrained containers

```html
<!-- ✅ -->
<img class="w-full h-full object-cover" :src="..." :alt="..." />

<!-- ❌ Default browser sizing inside a fixed container -->
<img class="w-full" :src="..." :alt="..." />
```

### Always provide a placeholder fallback

When `imageSrc` is optional, render a fallback `<div>` with a surface background:

```html
<img v-if="imageSrc" :src="imageSrc" :alt="imageAlt" class="w-full h-full object-cover" />
<div v-else class="w-full h-full bg-surface-container" />
```

### Image zoom pattern

For hover zoom: apply `overflow-hidden` to the wrapper and `transition-transform duration-500 group-hover:scale-110` to the `<img>`. Never animate the wrapper — only the inner image.

```html
<div class="overflow-hidden inner-recess">
  <img class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
</div>
```

### External image URLs

All current product/gallery images use Google CDN placeholder URLs. These are temporary. Before production:
- Replace with self-hosted URLs served from `public/` or a CDN.
- Update `alt` text to reflect real product/photo descriptions.
- Consider lazy loading (`loading="lazy"`) for gallery images below the fold.

---

## 12. Accessibility

### Icon accessibility

Material Symbols icons are decorative by default. Use `aria-hidden="true"` on all decorative icon `<span>` elements:

```html
<!-- ✅ Decorative icon in AppIcon.vue -->
<span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span>

<!-- ✅ Interactive icon-only button — needs aria-label -->
<button aria-label="Subscribe to newsletter">
  <span class="material-symbols-outlined" aria-hidden="true">arrow_right_alt</span>
</button>
```

### Interactive elements

- Every `<button>` that contains only an icon must have `aria-label`.
- Every `<a>` must have non-empty text content (visible or via `aria-label`).
- Mobile menu toggle in `TheNavbar` already has `aria-label="Toggle menu"`.

### Route announcer

`<NuxtRouteAnnouncer />` in `app/app.vue` automatically announces route changes to screen readers. Do not remove it.

### Semantic HTML

- Use `<section>` for page regions (all organisms use this correctly).
- Use `<nav>` for navigation (TheNavbar uses this correctly).
- Use `<footer>` for the footer (TheFooter uses this correctly).
- Use `<h1>` only once per page (HeroSection). Section headings use `<h2>`. Card headlines use `<h3>`.
- Do not skip heading levels.

### Color contrast

The design system maintains high contrast ratios: `on-background` (`#e4e1e6`) on `background` (`#131316`) passes WCAG AA. Do not introduce new text/background color combinations without verifying contrast ratio.

---

## 13. Anti-Patterns — Do Not Do These

### Framework and API patterns

| ❌ Do not | ✅ Instead |
|-----------|-----------|
| Use Options API (`export default { data() {...} }`) | `<script setup lang="ts">` |
| Use `defineComponent` | `<script setup>` (implicit in Nuxt) |
| Import Vue primitives manually (`import { ref } from 'vue'`) | Nuxt auto-imports them |
| Import components manually | Nuxt auto-imports from `app/components/` |
| Use `$emit` from Options API | `defineEmits<{}>()` |
| Use `this.$refs` | Template refs via `const el = ref<HTMLElement \| null>(null)` |

### Styling

| ❌ Do not | ✅ Instead |
|-----------|-----------|
| Use `.glass-panel` | `.glass-card` |
| Use `.btn-primary` or `.btn-secondary` | `.accent-gradient` or `border border-white/10` |
| Add `@apply` in `<style scoped>` | Use Tailwind classes directly in template |
| Hardcode hex values in templates (`bg-[#e60039]`) | Use token (`bg-primary-container`) |
| Use `display-lg` font size | v1 token — removed. Use `headline-xl` |
| Add `darkMode` toggle logic | Dark is always on. `html.dark` is unconditional |
| Create new global CSS classes without updating `main.css` | Add to `@layer components` in `main.css` |
| Use `!important` | Increase CSS specificity or use a component class |

### Component design

| ❌ Do not | ✅ Instead |
|-----------|-----------|
| Put data arrays in molecules or atoms | Data lives in organisms only |
| Call composables inside atoms or molecules | Composables are called in organisms only |
| Add a new usage of `TransmissionCard.vue` | Use `NewsArticleCard.vue` (v2 replacement) |
| Use `v-model` on a read-only display component | Emit an event or pass a callback prop |
| Use the loop index as `:key` | Use a stable unique identifier from the data |
| Add a color prop that accepts arbitrary strings | Constrain to a union type of valid variants |

### Performance

| ❌ Do not | ✅ Instead |
|-----------|-----------|
| Register scroll listeners without `{ passive: true }` | Always add `{ passive: true }` |
| Forget to call `observer.disconnect()` or `removeEventListener` | Register cleanup inside `onMounted` via `onUnmounted` |
| Animate layout-triggering properties (`width`, `height`, `top`, `left`) | Animate `transform` and `opacity` only |

---

## 14. Adding New Components — Checklist

When creating a new component, go through this checklist:

**Classification**
- [ ] Determine tier: atom, molecule, or organism
- [ ] Place in correct directory: `atoms/`, `molecules/`, `organisms/`
- [ ] Name correctly: PascalCase; singleton prefix `The` if applicable

**Script**
- [ ] Use `<script setup lang="ts">`
- [ ] Declare all props with explicit TypeScript generics
- [ ] Use `withDefaults` for any optional prop
- [ ] Do not import Vue or Nuxt built-ins (auto-imported)
- [ ] Do not import other components (auto-imported)

**Template**
- [ ] Single root element
- [ ] All `v-for` loops have `:key`
- [ ] All images have `:alt` binding or `alt=""` for decorative
- [ ] All icon-only interactive elements have `aria-label`
- [ ] All card-like surfaces use `.glass-card`
- [ ] All CTA buttons use `.accent-gradient`

**Data and state (organisms only)**
- [ ] Static content defined as `const` array in `<script setup>`
- [ ] If section is navigable: `id` attribute on root `<section>`
- [ ] If section is navigable: add to `TheNavbar` and `TheFooter` nav arrays
- [ ] If cards should animate on scroll: call `useScrollReveal()` and bind `containerRef`
- [ ] Add `data-reveal` to molecule root elements if scroll reveal is active

**Style**
- [ ] No `<style scoped>` unless Vue transition classes are needed
- [ ] No hardcoded hex values in template
- [ ] No v1 classes (`.glass-panel`, `.btn-primary`, etc.)

---

## 15. Quick Reference — Token Cheatsheet

### Colors

```
Background / Surface
  bg-background               #131316  — page bg
  bg-surface                  #131316  — flat surface
  bg-surface-container        #1f1f22  — card inner bg (used by .glass-card)
  bg-surface-container-low    #1b1b1e  — slightly elevated section (tour)
  bg-surface-container-lowest #0e0e11  — deepest (gallery bg, footer)
  bg-surface-container-high   #2a2a2d  — highest visible surface
  bg-surface-container-highest #353438 — header bar of active card

Text
  text-on-background          #e4e1e6  — primary text
  text-on-surface             #e4e1e6  — text on any surface (same value here)
  text-on-surface-variant     #e7bcbb  — secondary/muted text (warm rose-grey)

Accent
  text-primary                #ffb3b3  — passive accent (link rest state, icons)
  text-primary-container      #e60039  — high-energy active accent
  bg-primary-container        #e60039  — red background for badges, highlights
  bg-on-primary-container     #fff9f8  — text on red background

Borders
  border-outline              #ae8787  — medium border
  border-outline-variant      #5d3f3f  — subtle border
  border-white/5              —        — almost-invisible section dividers
  border-white/8              —        — card border (used in .glass-card)
  border-white/10             —        — visible subtle border
  border-white/20             —        — newsletter input underline
```

### Typography

```
font-headline-xl  + text-headline-xl   64px / 1.1 lh / -0.02em ls / 800w  (Syne)
font-headline-lg  + text-headline-lg   40px / 1.2 lh / -0.01em ls / 700w  (Syne)
font-headline-md  + text-headline-md   24px / 1.3 lh / 700w               (Syne)
font-body-lg      + text-body-lg       18px / 1.6 lh / 400w               (Plus Jakarta Sans)
font-body-md      + text-body-md       16px / 1.6 lh / 400w               (Plus Jakarta Sans)
font-label-sm     + text-label-sm      12px / 1 lh / 0.05em ls / 600w     (Plus Jakarta Sans)
```

Usage pattern: always apply both `font-*` (family) and `text-*` (size) together:
```html
<p class="font-body-md text-body-md text-on-surface-variant">...</p>
<h2 class="font-headline-lg text-headline-lg text-on-background uppercase">...</h2>
```

### Spacing

```
py-xs / px-xs / gap-xs    4px
py-sm / px-sm / gap-sm    12px   (button padding, small gaps)
py-md / px-md / gap-md    24px   (card padding, inline gaps)
py-lg / px-lg / gap-lg    48px   (internal section spacing)
py-xl / px-xl / gap-xl    80px   (section vertical padding)
gap-gutter                24px   (grid column gaps)
px-margin-mobile          16px   (horizontal page margin, mobile)
px-margin-desktop         48px   (horizontal page margin, desktop)
```

### Max width convention

```html
<!-- All sections use this centering pattern -->
<section class="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
```

`max-w-7xl` (80rem / 1280px) is the container max-width. `max-w-container-max` is also defined in Tailwind config as an alias.
