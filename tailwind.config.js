/** Design tokens live in src/index.css as CSS variables; Tailwind just maps them. */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: 'var(--ink)', paper: 'var(--paper)', mute: 'var(--mute)',
        line: 'var(--line)', panel: 'var(--panel)', accent: 'var(--accent)',
      },
      fontFamily: {
        sans: ['"Inter Tight Variable"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
    },
  },
}
