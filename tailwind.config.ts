import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#F7F4F2",
        cream: "#F5F0E8",
        surface: "#FFFFFF",
        sand: "#EFE7DD",
        line: "#E6DCD2",
        espresso: "#2E1B13",
        brown: {
          DEFAULT: "#5C3D2E",
          80: "#7E6455",
          60: "#9D887B",
          40: "#BDADA3",
          700: "#43291F",
        },
        orange: {
          DEFAULT: "#E8572A",
          soft: "#FDEAE3",
          600: "#D14A20",
        },
        gold: {
          DEFAULT: "#FFBF00",
          soft: "#FFF3D1",
          600: "#E5AC00",
        },
        purple: {
          DEFAULT: "#9B59B6",
          deep: "#6C3483",
          soft: "#F3E8F8",
        },
        sky: {
          DEFAULT: "#2E86DE",
          soft: "#E7F2FD",
        },
        success: "#38A169",
        danger: "#E53E3E",
      },
      fontFamily: {
        display: [
          '"Clash Grotesk"',
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "sans-serif",
        ],
      },
      fontSize: {
        label: ["0.75rem", { lineHeight: "1", letterSpacing: "0.14em" }],
        caption: ["0.75rem", { lineHeight: "1.4" }],
        "body-sm": ["0.9375rem", { lineHeight: "1.65" }],
        body: ["1rem", { lineHeight: "1.7" }],
        title: ["1.25rem", { lineHeight: "1.3" }],
        "display-md": [
          "clamp(1.75rem, 3vw, 2.5rem)",
          { lineHeight: "1.15", letterSpacing: "-0.02em" },
        ],
        "display-lg": [
          "clamp(2.25rem, 5vw, 3.5rem)",
          { lineHeight: "1.08", letterSpacing: "-0.025em" },
        ],
        "display-xl": [
          "clamp(2.6rem, 6vw, 4.25rem)",
          { lineHeight: "1.02", letterSpacing: "-0.03em" },
        ],
      },
      borderRadius: {
        xs: "6px",
        sm: "10px",
        md: "12px",
        lg: "16px",
        xl: "20px",
        "2xl": "24px",
        "3xl": "28px",
        "4xl": "32px",
        "5xl": "40px",
      },
      boxShadow: {
        xs: "0 1px 2px rgba(92,61,46,.06)",
        sm: "0 2px 6px rgba(92,61,46,.07)",
        md: "0 6px 18px rgba(92,61,46,.08)",
        lg: "0 14px 34px rgba(92,61,46,.10)",
        xl: "0 28px 70px rgba(92,61,46,.14)",
        cta: "0 10px 24px rgba(232,87,42,.28)",
        gold: "0 8px 20px rgba(255,191,0,.35)",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(.22,1,.36,1)",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        wave: {
          "0%,100%": { transform: "scaleY(.35)" },
          "50%": { transform: "scaleY(1)" },
        },
        rise: {
          from: { opacity: "0", transform: "translateY(14px)" },
          to: { opacity: "1", transform: "none" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
        rise: "rise .6s cubic-bezier(.22,1,.36,1) both",
      },
    },
  },
  plugins: [],
};

export default config;
