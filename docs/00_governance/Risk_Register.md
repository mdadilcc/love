# Project Risk Register

| Risk ID | Category | Severity | Likelihood | Impact Description | Mitigation Strategy | Owner | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **RSK-01** | Performance | P1 | High | Heavy 3D / WebGL canvases cause frame drops and sluggish scrolling on mid-range mobile devices. | Implement progressive enhancement: Static/2.5D CSS parallax on mobile; defer Three.js render loops when offscreen; cap pixel ratio to 1.5. | @parallax-expert | Active |
| **RSK-02** | Usability / Fit | P0 | High | High pet apparel/harness return rates due to breed-specific sizing ambiguities (e.g. French Bulldog vs. Whippet vs. Maine Coon). | Build interactive Pet Fit Finder with breed-specific neck/chest/weight presets and instant size recommendation badges on PDP. | @ux-researcher / @frontend-gsap | Active |
| **RSK-03** | Brand / Aesthetic | P1 | Medium | Design looks too generic or falls into cliché neon cyberpunk tropes instead of warm editorial luxury. | Enforce 2026 Warm Neutral palette (Cloud Linen + Deep Espresso ink + Persimmon Pop accent); reject pure black (#000000) and fluorescent gradients. | @brand-manager / @ui-designer | Active |
| **RSK-04** | Accessibility | P0 | Medium | Motion sickness or inaccessible interactive controls under WCAG 2.2 AA. | Respect prefers-reduced-motion; disable pinned scrub on reduced-motion preference; ensure 4.5:1 text contrast for Deep Espresso on Cloud Linen. | @qa-expert | Active |
| **RSK-05** | Commerce State | P1 | Low | Visual animations block or desync cart, variant selection, or checkout triggers. | Decouple animation layer from commerce state machine; React state / Zustand remains single source of truth for cart and inventory. | @ecommerce-architect | Active |
