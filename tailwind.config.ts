import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          green: {
            900: "#0E4A2E",
            800: "#15583A",
            700: "#1F6B3F",
            600: "#2C7D4C",
            50: "#EAF3EC",
          },
          cream: {
            DEFAULT: "#F5E8C9",
            50: "#FBF5E4",
            100: "#F8EFD6",
            200: "#F5E8C9",
            300: "#EBD9A8",
          },
          red: {
            DEFAULT: "#C8372D",
            600: "#B22E24",
            700: "#951F17",
          },
          gold: {
            DEFAULT: "#C9A54B",
            400: "#D8B869",
            600: "#A98735",
          },
          ink: "#0B1510",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        devanagari: ["var(--font-devanagari)", "serif"],
        chinese: ["var(--font-noto-tc)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
        numeral: ["var(--font-cormorant)", "serif"],
      },
      backgroundImage: {
        "gold-foil":
          "linear-gradient(135deg, #C9A54B 0%, #E6C978 25%, #C9A54B 50%, #8F6E23 75%, #C9A54B 100%)",
        "green-vignette":
          "radial-gradient(ellipse at center, transparent 0%, rgba(11,21,16,0.45) 100%)",
      },
      boxShadow: {
        luxe: "0 20px 60px -20px rgba(11,21,16,0.55)",
        "gold-glow": "0 0 0 1px rgba(201,165,75,0.3), 0 12px 40px -12px rgba(201,165,75,0.35)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "subtle-float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s ease-out forwards",
        "subtle-float": "subtle-float 4s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
        shimmer: "shimmer 3s linear infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
