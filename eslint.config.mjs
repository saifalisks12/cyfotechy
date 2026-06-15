export default [
  { ignores: [".next/**", "node_modules/**"] },
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    languageOptions: {
      parser: (await import("@typescript-eslint/parser")).default,
    },
    rules: {
      "no-unused-vars": "warn",
      "no-console": "off",
    },
  },
];
