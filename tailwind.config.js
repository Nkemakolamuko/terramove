/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      colors: {
        // TerraMove brand palette
        forest: {
          50: "#f0f7f3",
          100: "#d8ede3",
          200: "#b4dbc9",
          300: "#82c2a7",
          400: "#4ea37f",
          500: "#2d8663",
          600: "#1f6b4e",
          700: "#1B5E3B", // PRIMARY
          800: "#174d32",
          900: "#12402a",
          950: "#0a2518",
        },
        heading: ['"Fraunces"', "serif"],
        gold: {
          50: "#fffbeb",
          100: "#fff3c4",
          200: "#ffe484",
          300: "#ffcf3d",
          400: "#F5C518", // PRIMARY ACCENT
          500: "#e5a800",
          600: "#c47d00",
          700: "#9b5a00",
          800: "#7d4700",
          900: "#683c00",
        },
        teal: {
          50: "#f0faf8",
          100: "#ccede7",
          200: "#9adbd2",
          300: "#60c2b7",
          400: "#2A9D8F", // WATER ACCENT
          500: "#1e8070",
          600: "#186660",
          700: "#14524e",
          800: "#114040",
          900: "#0e3533",
        },
        mint: {
          100: "#e8f7f3",
          200: "#A8D8C8",
          300: "#7bc4af",
        },
        // Neutral
        stone: {
          50: "#fafaf9",
          100: "#f5f5f4",
          200: "#e7e5e4",
          300: "#d6d3d1",
          400: "#a8a29e",
          500: "#78716c",
          600: "#57534e",
          700: "#44403c",
          800: "#292524",
          900: "#1c1917",
          950: "#0c0a09",
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', "Georgia", "serif"],
        heading: ['"DM Serif Display"', "serif"],
        body: ['"DM Sans"', "sans-serif"],
        accent: ['"Cormorant Garamond"', "serif"],
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(180deg, rgba(11,37,24,0.55) 0%, rgba(11,37,24,0.2) 50%, rgba(11,37,24,0.7) 100%)",
        "card-gradient":
          "linear-gradient(180deg, transparent 40%, rgba(11,37,24,0.92) 100%)",
        "brand-gradient": "linear-gradient(135deg, #1B5E3B 0%, #2A9D8F 100%)",
        "gold-gradient": "linear-gradient(135deg, #F5C518 0%, #e5a800 100%)",
      },
      boxShadow: {
        card: "0 4px 24px rgba(11,37,24,0.12)",
        "card-hover": "0 12px 48px rgba(11,37,24,0.22)",
        nav: "0 2px 20px rgba(0,0,0,0.08)",
        gold: "0 4px 20px rgba(245,197,24,0.35)",
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease forwards",
        "fade-in": "fadeIn 0.5s ease forwards",
        "slide-in-left": "slideInLeft 0.7s ease forwards",
        float: "float 4s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideInLeft: {
          "0%": { opacity: "0", transform: "translateX(-30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
      },
    },
  },
  plugins: [],
};
