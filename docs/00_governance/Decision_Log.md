# Architectural & Strategic Decision Log (ADRs)

## ADR-001: Strict Palette Architecture (2026 Warm Neutral, No Pure Black)
- **Status:** Approved
- **Owner:** @brand-manager / @ui-designer
- **Evidence:** Modern luxury and Gen-Z editorial ecommerce is moving toward tactile, calm, warm-neutral surfaces (Cloud Linen #F4F0E9) paired with rich organic dark brown ink (Deep Espresso #3A2E27) and high-voltage playful accents (Persimmon Pop #FF6F3C). Stark pure black (#000000) creates harsh digital dissonance.
- **Decision:** Pure black (#000000) is banned across all components, borders, text, and SVG icons. Deep Espresso (#3A2E27) is the universal ink.
- **Affected Artifacts:** Design_System_2026.md, Tailwind theme configuration, SVG assets.

## ADR-002: Spatial 2.5D Parallax & Three.js Progressive Layering
- **Status:** Approved
- **Owner:** @parallax-expert / @frontend-gsap
- **Evidence:** Full-page 3D WebGL scenes frequently fail mobile performance budgets and harm Core Web Vitals (LCP > 3.5s).
- **Decision:** Utilize multi-plane 2.5D CSS/GSAP ScrollTrigger parallax as the primary visual storytelling mechanism (Z0-Z6), reserving lightweight Three.js canvases for isolated interactive moments (e.g. 3D Pet Tag Customizer and PDP 360 viewer) with automatic mobile fallbacks.
- **Affected Artifacts:** 3D_Parallax_Motion_Spec.md, Performance_Budget.md.

## ADR-003: Headless Commerce Architecture with Integrated Reactive State
- **Status:** Approved
- **Owner:** @ecommerce-architect
- **Evidence:** Rapid drop launches, bespoke breed sizing calculations, and dynamic bundle promotions require decoupling frontend presentation from rigid legacy templates.
- **Decision:** Adopt Next.js App Router with TypeScript and client-side Zustand store for frictionless real-time cart, wishlist, and sizing calculations, backed by typed mock schemas ready for Shopify/Medusa Storefront APIs.
