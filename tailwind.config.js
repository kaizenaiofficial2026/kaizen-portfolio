/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#0b0c0f",
        surface: "#121418",
        panel: "#151820",
        panelLight: "#1c1f28",
        gold: "#d8a41a",
        goldDeep: "#c4931a",
        goldGlow: "rgba(244, 180, 0, 0.35)",
        amber: "#f4b400",
        charcoal: "#2A2B30",
        alabaster: "#F9F9F9",
        slate: "#e7e9ee",
        muted: "#9aa3b2",
        dim: "#6b7280"
      },
      fontFamily: {
        sans: ["Satoshi", "General Sans", "system-ui", "sans-serif"],
        display: ["General Sans", "Satoshi", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "monospace"]
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(216, 164, 26, 0.15)",
        glowStrong: "0 0 0 1px rgba(216, 164, 26, 0.28)",
        panelHover: "0 12px 24px -10px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.1)"
      },
      backgroundImage: {
        "soft-grid":
          "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)"
      },
      borderRadius: {
        panel: "10px",
        card: "8px",
        widget: "6px"
      }
    }
  },
  plugins: []
};
