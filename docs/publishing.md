# Publishing Dracula Clarity

The theme has maintainer visual acceptance and is being prepared for its first registry submission.
The [public GitHub repository](https://github.com/ersankarimi/dracula-clarity) exists, its URL is set in the manifest,
and the maintainer's five screenshots are referenced by the README. The registry submission has not been made.

## Before submission

1. Successful maintainer-supplied format/lint/theme-check output is recorded in the
   [verification record](verification.md). Preserve that evidence; rerun checks when source changes or new failures
   justify it. Exact release-commit verification is still required.
2. Keep the maintainer-provided `assets/preview-1.jpeg` through `assets/preview-5.jpeg` aligned with the README. The primary
   preview is `preview-4.jpeg`; diagnostics in `preview-1.jpeg` are intentional. Refresh affected screenshots only if the
   release appearance changes.
3. The repository URL is already set in `extension.toml`. Commit and push the reviewed source to that repository when
   ready; the local Git remote has not been configured by this agent.
4. Prepare the reviewed release candidate and record the tested Zed version and visual observations. Set
   `publicationCommitVerified` to true only after verifying the candidate intended for submission.
5. Run `pnpm check:publish` manually. It stops until repository metadata, a preview asset, and the release-verification
   flag are present. Its file-existence check cannot establish that the screenshot is current; review that separately.
6. Follow the [official publishing guide](https://zed.dev/docs/extensions/publishing/publishing-guide) to submit this
   theme alone to the registry. Registry review determines acceptance.

Keep the MIT notice, original attribution, English-facing documentation, `dracula-clarity-theme` ID, and theme-only
packaging. A GitHub push alone is not a registry publication.

## Later updates

Bump the extension and package versions together, update CHANGELOG.md, validate the revised palette, refresh affected
screenshots, and submit the verified candidate through the official update process. Keep publication of this theme
independent from the experimental language package.

## What goes to GitHub

A source repository and the files needed by the running theme serve different purposes. Zed reads the theme declared
by `extension.toml`; keeping build tools in GitHub does not make them required for someone selecting the theme.

| Contents | Keep in this GitHub repository? | Purpose |
| --- | --- | --- |
| `extension.toml`, `themes/` | Yes | Extension metadata and generated theme definitions |
| `README.md`, `LICENSE`, `THIRD_PARTY_NOTICES.md`, `CHANGELOG.md` | Yes | Introduction, attribution, license and release history |
| `assets/` | Yes, curated public images | Screenshots used by the README |
| `source/`, `scripts/`, `schemas/` | Yes | Palette inputs, generation, validation and pinned provenance |
| `package.json`, `pnpm-lock.yaml`, `eslint.config.mjs`, `.editorconfig` | Yes | Reproducible development tools and formatting policy |
| `.github/`, `docs/`, `examples/` | Yes | CI, maintenance notes and synthetic review fixtures |
| `.zed/`, `.vscode/` | Optional in general; retained here | Repository-local contributor preferences, not settings installed by the theme |
| `node_modules/`, caches, logs, `.DS_Store`, `.local/` | No | Local dependencies and transient data, covered by `.gitignore` |
| `.git/` | Not an uploaded project directory | Local Git metadata; Git transfers tracked content and history |
| Sibling language experiment | No | Separate repository and release lifecycle |

For this project, keep the maintained source and tooling together. Do not ignore `source/`, `scripts/`, or `schemas/`
while leaving the build/check commands dependent on them; a fresh clone would lose its maintenance workflow. Commit the
pnpm lockfile, not `node_modules`. No build or lint commands were run as part of writing these notes.

Smaller theme repositories are valid too: [Dracula for Zed](https://github.com/dracula/zed) has themes and screenshots,
while [Zord](https://github.com/diogopereiradev/zord-theme) and [Haven](https://github.com/GersonDantas/Haven-Theme) also
keep manifests, theme files, licenses, documentation and preview assets. Their smaller layouts do not imply that every
project should omit generation and validation source.

For the installation format and registry submission process, follow Zed's
[extension documentation](https://zed.dev/docs/extensions/developing-extensions) and
[publishing guide](https://zed.dev/docs/extensions/publishing/publishing-guide). This project does not use npm's
`files` or `.npmignore` settings to select its GitHub contents. `.gitignore` concerns untracked local files; it does not
retroactively remove files already tracked by Git.
