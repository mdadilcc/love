# 3D Parallax & GSAP Motion Specification

## 1. Core Motion Choreography
1. **Hero Pinned Scrub Sequence:**
   - **Trigger:** `.hero-spatial-container`
   - **Start:** `top top`
   - **End:** `+=120%`
   - **Scrub:** `1.2s ease`
   - **Pin:** `true` (Desktop only: `min-width: 1024px`)
2. **Product Card Magnetic Micro-Hover:**
   - Subtle 3D tilt on card mousemove using CSS `perspective(1000px) rotateX(calc(var(--mouse-y) * 4deg)) rotateY(calc(var(--mouse-x) * -4deg))`.
3. **Cart Drawer Slide-Over:**
   - GSAP timeline with `xPercent: [100, 0]` and spring ease (`power3.out`, duration: 0.45s).
