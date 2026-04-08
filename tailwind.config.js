/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2563eb',
        'primary-foreground': '#ffffff',
        secondary: '#f3f4f6',
        'secondary-foreground': '#111827',
        accent: '#f3f4f6',
        'accent-foreground': '#111827',
        destructive: '#ef4444',
        'destructive-foreground': '#ffffff',
        muted: '#f3f4f6',
        'muted-foreground': '#6b7280',
        border: '#e5e7eb',
        input: '#e5e7eb',
        'input-background': '#ffffff',
        ring: '#2563eb',
        background: '#ffffff',
        foreground: '#111827',
      },
    },
  },
  plugins: [],
}
