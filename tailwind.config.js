/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', '"Noto Sans SC"', '"PingFang SC"', '"Microsoft YaHei"', 'system-ui', 'sans-serif'],
        serif: ['"Noto Serif SC"', '"Source Han Serif SC"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'Consolas', 'monospace'],
      },
      colors: {
        paper: {
          DEFAULT: '#FAF9F6',
          subtle: '#F3F1EC',
          elevated: '#FFFFFF',
        },
        ink: {
          DEFAULT: '#18181B',
          muted: '#52525B',
          soft: '#71717A',
        },
        cobalt: {
          DEFAULT: '#244775',
          light: '#35639E',
          soft: '#EBF1F8',
        },
        vermilion: {
          DEFAULT: '#C84B31',
          soft: '#FBECE8',
        },
        jade: {
          DEFAULT: '#1E7A5F',
          soft: '#E8F5F0',
        },
        amberink: {
          DEFAULT: '#B4690E',
          soft: '#FEF5E7',
        },
      },
    },
  },
  plugins: [],
}
