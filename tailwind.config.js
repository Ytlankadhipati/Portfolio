/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#050608",
          50: "#f4f5f7",
          100: "#e4e6ea",
          200: "#b9bec8",
          300: "#8b93a3",
          400: "#5b6376",
          500: "#3a4051",
          600: "#262b38",
          700: "#181b24",
          800: "#101218",
          900: "#0a0b0f",
          950: "#050608",
        },
        violet: {
          glow: "#8b5cf6",
        },
        cyan: {
          glow: "#22d3ee",
        },
        amber: {
          glow: "#f5b942",
        },
      },
      fontFamily: {
        display: ["'Clash Display'", "'Space Grotesk'", "system-ui", "sans-serif"],
        body: ["'Inter'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "grid-faint":
          "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
        "radial-fade":
          "radial-gradient(circle at center, rgba(139,92,246,0.18), transparent 70%)",
      },
      backgroundSize: {
        grid: "56px 56px",
      },
      boxShadow: {
        glow: "0 0 80px -20px rgba(139,92,246,0.55)",
        "glow-cyan": "0 0 80px -20px rgba(34,211,238,0.5)",
        card: "0 30px 60px -30px rgba(0,0,0,0.7)",
      },
      animation: {
        "spin-slow": "spin 14s linear infinite",
        float: "float 6s ease-in-out infinite",
        "float-delay": "float 7s ease-in-out infinite 1.2s",
        marquee: "marquee 28s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-18px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
