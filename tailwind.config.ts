import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.ts"],
  theme: {
    extend: {
      fontFamily: { sans: ["var(--font-sans)", "system-ui", "sans-serif"], mono: ["var(--font-mono)", "ui-monospace", "monospace"] },
      colors: { bg: "#0a0e14", panel: "#111823", line: "#1f2a3a", accent: "#2dd4bf", warn: "#f59e0b" },
    },
  },
  plugins: [],
} satisfies Config;
