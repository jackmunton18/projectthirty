/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],
  theme: {
    extend: {
      colors: {
        // Primary colors
        canvas: {
          default: '#fff',
          alt: '#238636',
          card: '#ddd',
        },
        cta: {
          bg: '#238636',
          hover: '#2a903b',
          focus: '#1e7a30',
          disabled: '#24562d',
          fg: '#fff',
          secondary: {
            bg: '#333',
            hover: '#444',
            focus: '#555',
            disabled: '#222',
            fg: '#fff',
          }
        },
        fg: {
          default: '#333',
          invert: '#fff',
          secondary: '#555'
        },
        // Accent colors
        accent: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6', // Base accent
          600: '#0d9488',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
          950: '#042f2e',
        },
        // Success, warning, error states
        success: '#10b981', // Green
        warning: '#f59e0b', // Amber
        error: '#ef4444',   // Red
        info: '#3b82f6',    // Blue
      }
    },
  },
  plugins: [],
}

