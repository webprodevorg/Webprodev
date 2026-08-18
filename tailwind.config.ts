import type { Config } from "tailwindcss";

const config: Config = {
  // v3.93.4 (Gerard): el tema lo manda la WEB (clase .dark en <html>, vía
  // JS_INIT + ThemeToggle), NO el sistema operativo. Sin esto, Tailwind
  // generaba las utilidades dark:* con @media (prefers-color-scheme) y un
  // visitante con el sistema en oscuro y la web en claro recibía textos
  // blancos sobre fondos blancos (y al revés).
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        /* Tokens adaptables al tema: el valor real vive en variables CSS
           (globals.css :root / html.dark). Alpha vía <alpha-value>.       */
        paper: "rgb(var(--paper) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        mute: "rgb(var(--mute) / <alpha-value>)",
        ochre: "rgb(var(--ochre) / <alpha-value>)",
        gold: "rgb(var(--gold) / <alpha-value>)",
        carmin: "rgb(var(--carmin) / <alpha-value>)",
        /* Tokens fijos (capítulos noche: igual en claro y en oscuro)      */
        night: "#0C0A10",
        nink: "#EFECE6",
        ash: "#A79B8A", // AA 7.02 sobre night (verificado)
        brassl: "#B59F82", // AA 7.52 sobre night (verificado)
        atlantic: "#57E6C4", // acento aurora (solo night)
      },
      fontFamily: {
        sans: ["var(--sg)", "system-ui", "sans-serif"],
        serif: ["var(--is)", "Georgia", "serif"],
        mono: ["var(--jm)", "ui-monospace", "monospace"],
      },
      fontSize: {
        display: ["clamp(2.9rem,7.6vw,7.6rem)", { lineHeight: "0.96", letterSpacing: "-0.02em" }],
        h2: ["clamp(2.1rem,4.6vw,4.6rem)", { lineHeight: "1.0", letterSpacing: "-0.015em" }],
        row: ["clamp(1.7rem,3.6vw,3.4rem)", { lineHeight: "1.05", letterSpacing: "-0.01em" }],
      },
      transitionTimingFunction: { firma: "cubic-bezier(0.16,1,0.3,1)" },
    },
  },
  plugins: [],
};
export default config;
