import type { Config } from "tailwindcss";
import tailwindAnimate from "tailwindcss-animate";

/**
 * Cor em OKLCH, com o placeholder `<alpha-value>`.
 *
 * O token em globals.css guarda só `L C H`; aqui vira
 * `oklch(19% 0.012 250 / <alpha-value>)`. É o que mantém o modificador de
 * opacidade (`border-border/60`, `bg-accent/10`) funcionando — se o token
 * guardasse a função inteira, o Tailwind não teria onde injetar o alfa.
 */
const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        border: "oklch(var(--border) / <alpha-value>)",
        input: "oklch(var(--input) / <alpha-value>)",
        ring: "oklch(var(--ring) / <alpha-value>)",
        background: "oklch(var(--background) / <alpha-value>)",
        foreground: "oklch(var(--foreground) / <alpha-value>)",
        /** Segunda folha de papel — faixa que muda o chão sem virar cartão. */
        paper2: "oklch(var(--paper-2) / <alpha-value>)",
        primary: {
          DEFAULT: "oklch(var(--primary) / <alpha-value>)",
          foreground: "oklch(var(--primary-foreground) / <alpha-value>)",
        },
        secondary: {
          DEFAULT: "oklch(var(--secondary) / <alpha-value>)",
          foreground: "oklch(var(--secondary-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "oklch(var(--muted) / <alpha-value>)",
          foreground: "oklch(var(--muted-foreground) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "oklch(var(--accent) / <alpha-value>)",
          foreground: "oklch(var(--accent-foreground) / <alpha-value>)",
          // Acento em TEXTO: o siena de superfície não passa AA como texto.
          ink: "oklch(var(--accent-ink) / <alpha-value>)",
        },
        card: {
          DEFAULT: "oklch(var(--card) / <alpha-value>)",
          foreground: "oklch(var(--card-foreground) / <alpha-value>)",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 1px)",
        sm: "calc(var(--radius) - 1px)",
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        /** Escala de display — clamp entre 375px e 1440px. */
        "display-s": ["clamp(2.25rem, 1.4rem + 3.6vw, 3.5rem)", { lineHeight: "1" }],
        "display-m": ["clamp(2.75rem, 1.2rem + 6.6vw, 5.5rem)", { lineHeight: "0.98" }],
        "display-l": ["clamp(3.25rem, 0.6rem + 11.3vw, 8rem)", { lineHeight: "0.94" }],
      },
      maxWidth: {
        container: "1480px",
      },
      transitionTimingFunction: {
        "ease-out-quint": "cubic-bezier(0.22, 1, 0.36, 1)",
        "ease-in-out-quint": "cubic-bezier(0.83, 0, 0.17, 1)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s cubic-bezier(0.22, 1, 0.36, 1)",
        "accordion-up": "accordion-up 0.2s cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [tailwindAnimate],
};

export default config;
