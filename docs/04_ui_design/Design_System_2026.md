# PAWHAUS Design System (2026 Token Specification)

## 1. Color Palette Tokens
```css
:root {
  --color-canvas-base: #F4F0E9;       /* Cloud Linen */
  --color-canvas-surface: #E4DCD1;    /* Taupe Mist */
  --color-ink-primary: #3A2E27;       /* Deep Espresso - Universal Text/Ink */
  --color-ink-muted: #7A6F65;         /* Warm Grey */
  --color-accent-primary: #FF6F3C;    /* Persimmon Pop - CTAs */
  --color-accent-secondary: #3DDC84;  /* Electric Green - Live Drop */
  --color-accent-tertiary: #7B4F6E;   /* Plum Dusk - Capsule Editions */
  --color-border-hairline: #D8CFC2;   /* Sand Line */
}
```

## 2. Typography Hierarchy
- **Display / Editorial Headings:** Playfair Display / Syne Serif Bold, Deep Espresso.
- **Body & Commerce Controls:** Plus Jakarta Sans / Inter Variable (400, 500, 600, 700).
- **Micro-Labels & Technical Specs:** JetBrains Mono / Space Grotesk (Caps, 11px, tracking-widest).

## 3. Elevation & Radius Tokens
- **Border Radius:**
  - Small pills & tags: `9999px` (Rounded-Full)
  - Cards & modals: `16px` (`rounded-2xl`)
  - Hero image containers: `24px` (`rounded-3xl`)
- **Box Shadows:** Soft organic shadows with warm espresso tint (e.g. `0 10px 30px rgba(58, 46, 39, 0.08)`).
