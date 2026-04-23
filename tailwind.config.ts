import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        kraft: {
          50: "#FAF7F2",
          100: "#F7E7CE",
          200: "#E8D5B5",
          300: "#D4BC93",
          400: "#C4A77D",
          500: "#B08D5E",
          600: "#96734A",
          700: "#7A5C3B",
          800: "#5E452D",
          900: "#3D2E1F",
        },
        forest: {
          50: "#E8F5E0",
          100: "#C8E6B5",
          200: "#A5D68A",
          300: "#7EC05E",
          400: "#5AAE3A",
          500: "#3D8C24",
          600: "#2D5016",
          700: "#234012",
          800: "#1A300D",
          900: "#102008",
        },
        champagne: {
          50: "#FFFDF9",
          100: "#FEF9F0",
          200: "#FDF5E5",
          300: "#F7E7CE",
          400: "#F0D9B5",
          500: "#E5C799",
          600: "#D4AD74",
          700: "#BF9254",
          800: "#A07539",
          900: "#7A5928",
        },
        charcoal: {
          50: "#F5F5F5",
          100: "#E0E0E0",
          200: "#BDBDBD",
          300: "#9E9E9E",
          400: "#757575",
          500: "#616161",
          600: "#424242",
          700: "#2D2D2D",
          800: "#1A1A1A",
          900: "#0D0D0D",
        },
        amber: {
          glow: "#FFB74D",
          warm: "#FFA726",
          deep: "#F57C00",
        },
      },
      fontFamily: {
        serif: ["Playfair Display", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      animation: {
        "float-slow": "float 8s ease-in-out infinite",
        "float-medium": "float 6s ease-in-out infinite",
        "float-fast": "float 4s ease-in-out infinite",
        breathe: "breathe 6s ease-in-out infinite",
        "stamp-press": "stampPress 0.3s ease-out",
        "unfold": "unfold 0.6s ease-out",
        "grain-shift": "grainShift 0.5s steps(2) infinite",
        "marquee": "marquee 30s linear infinite",
        "marquee-reverse": "marquee-reverse 30s linear infinite",
        "bounce-gentle": "bounceGentle 2s ease-in-out infinite",
        "ink-bleed": "inkBleed 0.8s ease-out forwards",
        "tape-unroll": "tapeUnroll 2s ease-out",
        "dust-float": "dustFloat 12s ease-in-out infinite",
        "corner-fold": "cornerFold 0.4s ease-out",
        "magnetic-pull": "magneticPull 0.3s ease-out",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "33%": { transform: "translateY(-10px) rotate(1deg)" },
          "66%": { transform: "translateY(-5px) rotate(-1deg)" },
        },
        breathe: {
          "0%, 100%": { opacity: "0.3" },
          "50%": { opacity: "0.5" },
        },
        stampPress: {
          "0%": { transform: "scale(1) translateY(0)", boxShadow: "0 4px 15px rgba(0,0,0,0.2)" },
          "50%": { transform: "scale(0.97) translateY(2px)", boxShadow: "0 2px 8px rgba(0,0,0,0.15)" },
          "100%": { transform: "scale(1) translateY(0)", boxShadow: "0 4px 15px rgba(0,0,0,0.2)" },
        },
        unfold: {
          "0%": { transform: "rotateX(-90deg)", opacity: "0" },
          "100%": { transform: "rotateX(0deg)", opacity: "1" },
        },
        grainShift: {
          "0%": { transform: "translate(0, 0)" },
          "100%": { transform: "translate(-5%, -5%)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
        bounceGentle: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        inkBleed: {
          "0%": { opacity: "0", filter: "blur(8px)", transform: "scale(0.8)" },
          "60%": { opacity: "1", filter: "blur(2px)", transform: "scale(1.02)" },
          "100%": { opacity: "1", filter: "blur(0px)", transform: "scale(1)" },
        },
        tapeUnroll: {
          "0%": { width: "0%", opacity: "0.5" },
          "100%": { width: "100%", opacity: "1" },
        },
        dustFloat: {
          "0%": { transform: "translateY(0) translateX(0) rotate(0deg)", opacity: "0" },
          "10%": { opacity: "0.6" },
          "90%": { opacity: "0.6" },
          "100%": { transform: "translateY(-100vh) translateX(50px) rotate(360deg)", opacity: "0" },
        },
        cornerFold: {
          "0%": { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" },
          "50%": { clipPath: "polygon(5% 0, 100% 0, 100% 100%, 0 100%)" },
          "100%": { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" },
        },
        magneticPull: {
          "0%": { transform: "translate(0, 0)" },
          "100%": { transform: "translate(var(--mx), var(--my))" },
        },
      },
      backgroundImage: {
        "paper-grain": "url('/textures/grain.svg')",
        "kraft-texture": "url('/textures/kraft.svg')",
      },
      boxShadow: {
        "kraft": "0 4px 20px rgba(196, 167, 125, 0.3)",
        "kraft-lg": "0 8px 40px rgba(196, 167, 125, 0.4)",
        "kraft-glow": "0 0 30px rgba(196, 167, 125, 0.2)",
        "forest": "0 4px 20px rgba(45, 80, 22, 0.3)",
        "amber-glow": "0 0 40px rgba(255, 183, 77, 0.3)",
        "stamp": "inset 0 2px 4px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.08)",
      },
      screens: {
        'xs': '475px',
      },
    },
  },
  plugins: [],
};
export default config;
