import { defineConfig } from "oxlint"

export default defineConfig({
  ignorePatterns: ["build/**", ".next/**", "node_modules/**"],
  plugins: ["eslint", "typescript", "nextjs", "unicorn", "react", "oxc", "import", "jsx-a11y"],
  categories: {
    correctness: "error",
    suspicious: "warn",
  },
  rules: {
    "react/react-in-jsx-scope": "off",
    "import/no-cycle": ["error", { maxDepth: 3 }],
    "import/no-unassigned-import": ["warn", { allow: ["**/*.css", "./_themes"] }],
  },
  env: {
    builtin: true,
    browser: true,
    node: true,
  },
})
