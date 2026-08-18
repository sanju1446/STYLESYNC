/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        // Dark mode surfaces
        charcoal: {
          950: "#0B0B0C",
          900: "#131314",
          800: "#1B1B1D",
          700: "#242426",
          600: "#323234"
        },
        // Light mode surfaces
        ivory: {
          50: "#FAF9F6",
          100: "#F3F1EC",
          200: "#E9E6DE"
        },
        // Signature accent — warm brass, not the generic terracotta
        brass: {
          300: "#D9C08A",
          400: "#C9A868",
          500: "#B8935A",
          600: "#9C7A46"
        },
        ink: {
          900: "#151513",
          600: "#5C5A54"
        }
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"]
      },
      borderRadius: {
        xl2: "1.25rem"
      },
      boxShadow: {
        glow: "0 0 40px -12px rgba(201,168,104,0.35)",
        card: "0 8px 30px -12px rgba(0,0,0,0.45)"
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" }
        }
      },
      animation: {
        fadeUp: "fadeUp 0.5s ease-out both",
        shimmer: "shimmer 1.6s linear infinite"
      }
    }
  },
  plugins: []
};
