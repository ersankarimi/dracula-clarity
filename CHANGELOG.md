# Changelog

## Unreleased

- Color JSON/JSONC keys cyan through their dedicated capture, preserving neutral TypeScript properties.

- Opt this repository into combined semantic highlighting and map parameter references to the existing parameter style.

- Distinguish lavender variables, neutral properties and cyan types while preserving plain template text.
- Document the native import/variable capture limitation instead of claiming context-specific import colors.

- Replace the placeholder-workspace preview with a branded capture of the theme repository only.
- Add repository-local ESLint + Antfu/Stylistic formatting, editor settings, and lint validation.

- Use neutral delimiter punctuation so Vue directive prefixes such as @, : and # no longer inherit pink.
- Give inlay hints a distinct blue-slate background, cool pale text and regular-weight italics while retaining the enabled hint categories.
- Separate active tabs with a muted purple surface from darker inactive tabs.
- Separate the gutter from the code surface and strengthen fixed indent guides.
- Distinguish local selection from other text occurrences and read/write highlights.
- Use cyan, purple, yellow, green and orange bracket accents; retain red for diagnostics.
- Extend contrast coverage definitions to document highlight backgrounds.
- Source changes await manual build, checks and visual review.

## 0.1.0

- Package the existing enhanced Dracula palette as a standalone opaque theme.
- Preserve layered charcoal surfaces, bright labels, Vue syntax accents, and stronger diagnostics.
- Add reproducible generation, schema validation, contrast checks, and public preview fixtures.
