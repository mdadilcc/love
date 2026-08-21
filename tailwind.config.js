/** @type {import("tailwindcss").Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          base: "#F4F0E9",    // Cloud Linen (Zero pure white)
          surface: "#E4DCD1", // Taupe Mist
          card: "#EDE5DB",
        },
        ink: {
          primary: "#3A2E27", // Deep Espresso (Zero pure black #000000)
          muted: "#7A6F65",   // Warm Grey
          light: "#A3978C",
        },
        accent: {
          primary: "#FF6F3C",   // Persimmon Pop
          secondary: "#3DDC84", // Electric Green
          tertiary: "#7B4F6E",  // Plum Dusk
          hover: "#E85A27",
        },
        line: {
          hairline: "#D8CFC2", // Sand Line
          subtle: "#E9E2D8",
        }
      },
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        sans: ["Plus Jakarta Sans", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      boxShadow: {
        "warm-sm": "0 2px 8px rgba(58, 46, 39, 0.04)",
        "warm-md": "0 8px 24px rgba(58, 46, 39, 0.08)",
        "warm-lg": "0 16px 40px rgba(58, 46, 39, 0.12)",
        "warm-xl": "0 24px 60px rgba(58, 46, 39, 0.16)",
      }
    },
  },
  plugins: [],
};
