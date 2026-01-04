const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
  purge: {
    content: [
      "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
      "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    safelist: [
      { pattern: /from-(blue|green|yellow|red|gray|purple)-400/ },
      { pattern: /to-(blue|green|yellow|red|gray|purple)-700/ },
    ],
  },
};

export default config;
