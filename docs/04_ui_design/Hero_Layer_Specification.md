# Hero 6-Layer Parallax Architecture (Z0-Z6)

| Layer | Depth | Content Description | GSAP Transform Scrub | Reduced Motion Fallback |
| :--- | :--- | :--- | :--- | :--- |
| **L0 (Z0)** | -100px | Cloud Linen textured ambient canvas | `yPercent: 10` | Static background |
| **L1 (Z1)** | -50px | Soft studio lighting beam & shadows | `yPercent: 18, opacity: 0.8` | Static soft gradient |
| **L2 (Z2)** | 0px | Big Editorial Headline ("HAUTE PAWS & HIGH SPIRITS") | `yPercent: -15` | Static centered heading |
| **L3 (Z3)** | +60px | High-Res Editorial Pet Subject (Frenchie in Sherpa Vest) | `yPercent: -35, scale: 1.05` | Static centered image |
| **L4 (Z4)** | +120px | Floating Product Pill & Interactive Badge | `yPercent: -50, rotate: 2` | Fixed badge |
| **L5 (Z5)** | +180px | Foreground Shoppable Quick-Add Card & CTA Buttons | Fixed UI layer | Standard sticky UI |
