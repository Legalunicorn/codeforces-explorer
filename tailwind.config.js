/* eslint-disable import/no-anonymous-default-export */

// Radix color scales change with the light and dark theme. In each one, 1-2 are
// backgrounds, 3-5 components, 6-8 borders, 9-10 solid colors and 11-12 text.
function radixScale(name) {
  const steps = Array.from({ length: 12 }, (_, i) => i + 1);
  return Object.fromEntries(
    steps.map((step) => [step, `var(--${name}-${step})`]),
  );
}

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class", // set by the Radix Theme component
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    fontFamily: {
      'sans': ['ui-sans-serif', 'system-ui'],
      'inter': ['inter','ui-sans-serif', 'system-ui'],
      'spaceMono': ['space-mono','ui-sans-serif', 'system-ui'],
    },
    extend: {
      colors: {
        amber: radixScale("amber"),
        gray: radixScale("gray"),
        green: radixScale("green"),
        indigo: radixScale("indigo"),
        red: radixScale("red"),
      },
    },
  },
  plugins: [],
}

