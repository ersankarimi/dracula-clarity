# Developing Dracula Clarity

These tools support maintaining the theme. They are not required to use the generated theme in Zed.

## Setup and commands

Use Node.js 24 and pnpm 10. The lockfile and `packageManager` field pin the development setup.

On a fresh checkout, install development dependencies once:

```sh
pnpm install --frozen-lockfile --ignore-scripts
```

After changing maintained files or the palette:

```sh
pnpm format
pnpm build
pnpm check
```

`pnpm format` applies ESLint fixes. `pnpm lint` reports differences without changing files. `pnpm check` runs lint and the theme validation; `pnpm check:theme` runs only the theme validation.



Edit `source/clarity-overrides.json`; the build merges it with the pinned upstream style and writes
`themes/dracula-clarity.json`. Syntax overrides merge by capture and property. Reload the dev extension or restart Zed
to inspect the generated theme.

The theme check covers the official theme schema, manifest, reproducible output, opaque surfaces, and the color pairs in
`source/contrast-pairs.json`. It is **not a complete WCAG audit**. See [verification](verification.md) for the
distinction between maintainer visual acceptance, historical automated results, and release checks still to be recorded.

## Consistent formatting

[ESLint with the Antfu config](https://github.com/antfu/eslint-config) supplies Stylistic rules and support for the maintained JavaScript/TypeScript, Vue, JSON/JSONC, YAML, TOML and Markdown files. The chosen style uses two spaces, double quotes and semicolons in scripts. JSON and TOML retain their own syntax requirements. Markdown coverage includes supported rules and code fences; this setup does not reflow every paragraph or table through a separate document formatter.

The policy lives in `eslint.config.mjs` and `.editorconfig`. Repository-scoped `.zed/settings.json` and `.vscode/settings.json` route save actions through ESLint. They apply to this theme repository only and require working ESLint editor integration after installing the dev dependencies. Global preferences and the sibling language experiment are not modified.

Generated `themes/` output, the downloaded `schemas/`, the pinned Dracula source, provenance and lockfile are excluded from auto-fix. Regenerate the theme using `pnpm build` and update the lockfile through pnpm. Do not add a competing Prettier formatting pass.

Regular value imports currently share Zed's `variable` capture with ordinary variables, so their names also receive the
lavender variable color. Theme-only settings cannot make that import occurrence white independently. Interface/object
property names and member accesses use neutral white; type names remain cyan. See [capture limits](visual-design.md#variables-and-template-text).

### Parameter references in Zed

The repository's Zed settings enable `semantic_tokens: "combined"` for JavaScript, TypeScript, TSX and Vue, and map the
LSP `parameter` token to the theme's `variable.parameter` style. With a working semantic-token provider, both a
parameter declaration and its references inside the function can use the same peach color and italic style. An unrelated
variable with the same spelling outside that scope keeps the normal variable color.

After changing this setting, use **editor: restart language server** in Zed's command palette if the colors do not
refresh. No theme rebuild or dependency installation is needed solely for this editor setting. Provider support is still
required; the setting cannot create semantic information that a server does not supply. Installing the theme in another
project does not automatically enable these repository-local preferences.

## Example files and Vue diagnostics

`examples/` contains public syntax and visual-review fixtures, not a runnable Vue application. The theme's development
dependencies include the generator's validation tools; they do **not** include Vue or an application TypeScript
configuration.

If `from "vue"` in `examples/Preview.vue` is underlined with an unresolved-module diagnostic, installing this root
package's existing dependencies will not add Vue. That diagnostic concerns the example's project context, not the theme.
For Vue language-server review with resolved imports, copy the example into a disposable file inside an existing
Vue/Nuxt project whose dependencies are already installed. No application server or build is needed just to review the
colors.

For a dependency-free starting point, use `examples/visual-review.ts` or `examples/hint-review.ts`. Parameter hints
still depend on the language server and your editor preferences. Do not suppress real diagnostics merely to produce a
clean screenshot.

For JSON/JSONC screenshots, `examples/preview.jsonc` shows keys, string values, numbers, booleans, comments and nested data.
It is sample data, not a configuration file to copy into Zed settings.

For diagnostic screenshots, open `examples/diagnostics-preview.ts` with the regular TypeScript language selected.
It intentionally contains three type errors: an incompatible assignment, a misspelled property, and an invalid union
value. Keep its diagnostics visible; do not execute this file or treat it as a passing type-check fixture. It remains
covered by ESLint formatting, while the theme validation checks the theme rather than compiling these examples.


## Repository contents

See [publishing and repository layout](publishing.md#what-goes-to-github) for which files belong in GitHub and which
files should stay local. Development dependencies, source fixtures and editor preferences are separate from the theme
JSON loaded by Zed.
