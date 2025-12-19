import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: ["./app/**/{**,.client,.server}/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        // TODO: Maybe replace this by Brockmann
        serif: ["Space Grotesk", "ui-sans-serif", "system-ui"],
        sans: [
          "Satoshi",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
          "Apple Color Emoji",
          "Segoe UI Emoji",
          "Segoe UI Symbol",
          "Noto Color Emoji",
        ],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        xs: "0px 1px 2px 0px #0000000D",
        sm: "0px 1px 2px -1px #0000001A, 0px 1px 3px 0px #0000001A",
        md: "0px 2px 4px -2px #0000001A, 0px 4px 6px -1px #0000001A",
        lg: "0px 4px 6px -4px #0000001A, 0px 10px 15px -3px #0000001A",
        xl: "0px 8px 10px -6px #0000001A, 0px 20px 25px -5px #0000001A",
        "2xl": "0px 25px 50px -12px #00000040",
        inner: "0px 2px 4px 0px #0000000D inset",
        gold: "0px 0px 6px 0px #FFE297",
      },
      backgroundImage: {
        "main-gradient":
          "linear-gradient(90.78deg, #FFFFB7 0%, #FFE297 3.29%, #F8D57B 20.39%, #FFEEB4 37.13%, #F0C34E 85.19%, #FEEAB7 100%, #FEFFF1 100%)",
        "green-gradient":
          "linear-gradient(102.16deg, #74FFDE 0%, #00DE73 25%, #41F09C 51%, #03D26E 77%, #00C466 100%)",
        "orange-gradient":
          "linear-gradient(102.16deg, #FF7962 0%, #FF9F8F 51%, #FF4B2C 77%, #FF7962 100%)",
        "blue-gradient":
          "linear-gradient(102.16deg, #74C0FF 0%, #007ADE 25%, #41DFF0 51%, #0371D2 77%, #0069C4 100%)",
        "pink-gradient":
          "linear-gradient(102.16deg, #D874FF 0%, #DE00D3 25%, #F041E4 51%, #C103D2 77%, #C400B7 100%)",
        "litblue-gradient":
          "linear-gradient(102.16deg, #62D8FF 0%, #8FFFDD 51%, #2CA7FF 77%, #62E2FF 100%)",
        "lime-yellow-gradient":
          "linear-gradient(90.78deg, #FFFFB7 0%, #FFFD97 3.29%, #A9F87B 20.39%, #F3FFB4 37.13%, #E0F04E 85.19%, #FEEAB7 100%, #FEFFF1 100%)",
        "purple-gradient":
          "linear-gradient(102.16deg, #CC74FF 0%, #9800DE 25%, #9B41F0 51%, #5603D2 77%, #5800C4 100%)",
      },
      colors: {
        gold: {
          50: "hsl(var(--color-gold-50))",
          100: "hsl(var(--color-gold-100))",
          200: "hsl(var(--color-gold-200))",
          300: "hsl(var(--color-gold-300))",
          400: "hsl(var(--color-gold-400))",
          500: "hsl(var(--color-gold-500))",
          600: "hsl(var(--color-gold-600))",
          700: "hsl(var(--color-gold-700))",
          800: "hsl(var(--color-gold-800))",
          900: "hsl(var(--color-gold-900))",
        },
        woodsmoke: {
          950: "hsl(var(--color-woodsmoke-950))",
          900: "hsl(var(--color-woodsmoke-900))",
          800: "hsl(var(--color-woodsmoke-800))",
        },
        white: {
          1000: "hsl(var(--color-white))",
          200: "hsl(var(--color-white-200))",
        },
        green: "hsl(var(--color-green))",
        blue: "hsl(var(--color-blue))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
      },
    },
  },
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  plugins: [require("tailwindcss-animate")],
} satisfies Config;