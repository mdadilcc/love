# 13. Motion & 3D Usability Evaluation

| Effect | Classification | Usability Impact | Implementation Rule |
| :--- | :--- | :--- | :--- |
| **2.5D Multi-Layer Hero Parallax** | **VALUE-ADDING** | Establishes high-end luxury storytelling and brand immersion. | Use GSAP ScrollTrigger with CSS transforms; disable pin on mobile devices. |
| **Interactive 3D Tag Customizer** | **VALUE-ADDING** | Increases purchase confidence and delight through instant visual engraving feedback. | Isolated Three.js canvas; lazy-loaded on demand; stop render loop when idle. |
| **Product Card Micro-Hover** | **VALUE-ADDING** | Reveals product on-pet fit effortlessly without clicking. | CSS transition 0.3s ease-out; hardware accelerated. |
| **Full-Page WebGL Hijacking** | **HARMFUL** | Causes motion sickness, scroll sluggishness, and purchase drop-off. | **STRICTLY PROHIBITED.** Standard native scroll physics with Lenis smooth-scroll only where tested. |
