import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        border: '#27272a',
        input: '#18181b',
        ring: '#8b5cf6',
        background: {
          DEFAULT: '#09090b',
          secondary: '#18181b',
        },
        foreground: '#fafafa',
        primary: {
          DEFAULT: '#8b5cf6',
          foreground: '#fafafa',
          hover: '#7c3aed',
          light: '#a78bfa',
        },
        secondary: {
          DEFAULT: '#27272a',
          foreground: '#fafafa',
        },
        accent: {
          DEFAULT: '#ec4899',
          foreground: '#fafafa',
        },
        success: {
          DEFAULT: '#10b981',
          light: '#34d399',
        },
        error: {
          DEFAULT: '#ef4444',
          light: '#f87171',
        },
        warning: {
          DEFAULT: '#f59e0b',
        },
        muted: {
          DEFAULT: '#27272a',
          foreground: '#a1a1aa',
        },
        card: {
          DEFAULT: '#18181b',
          foreground: '#fafafa',
        },
      },
      keyframes: {
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '10%, 30%, 50%, 70%, 90%': { transform: 'translateX(-5px)' },
          '20%, 40%, 60%, 80%': { transform: 'translateX(5px)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        shake: 'shake 0.5s',
        fadeIn: 'fadeIn 0.3s ease-in',
        slideUp: 'slideUp 0.4s ease-out',
      },
    },
  },
  plugins: [],
};

export default config;
