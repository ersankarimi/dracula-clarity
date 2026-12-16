import antfu from "@antfu/eslint-config";

export default antfu({
  type: "lib",
  // One style authority for our scripts, examples, data, docs and manifests.
  stylistic: {
    indent: 2,
    quotes: "double",
    semi: true,
    braceStyle: "1tbs",
    lessOpinionated: true,
  },
  typescript: true,
  vue: true,
  jsonc: true,
  yaml: true,
  toml: true,
  markdown: true,
  // Use ESLint rules; do not add another formatter pipeline.
  formatters: false,
  ignores: [
    // Rebuild generated output; never restyle it through ESLint.
    "themes/**",
    // Preserve downloaded schema, pinned upstream style and provenance verbatim.
    "schemas/**",
    "source/dracula-1.1.2.json",
    "source/upstream.json",
    "pnpm-lock.yaml",
  ],
});
