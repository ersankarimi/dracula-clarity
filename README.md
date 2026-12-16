# Dracula Clarity

A personal Dracula-inspired dark theme for Zed by **Ersan Karimi**.

I put this together while moving my day-to-day workflow to Zed. It reflects my preference for opaque charcoal
surfaces, lavender variables, cyan accents, and a touch of purple in the interface. I'm sharing it in case the same
combination suits your setup; the palette is a collection of my personal choices.

Built on [Dracula for Zed](https://github.com/dracula/zed), with its original MIT attribution preserved. Dracula Clarity
is an independently maintained variation.

## Preview

![Dracula Clarity in Zed with a public Vue example](assets/preview-4.jpeg)

_Public sample files in the Dracula Clarity workspace, captured by the maintainer._

<details>
<summary>More previews: TypeScript, hints, diagnostics, and indentation</summary>

### TypeScript syntax

![TypeScript syntax with lavender variables and neutral properties](assets/preview-3.jpeg)

### Parameters and inlay hints

![Peach parameter references and blue-slate inlay hint backgrounds](assets/preview-2.jpeg)

### Intentional diagnostics

![TypeScript errors deliberately included in the diagnostics preview fixture](assets/preview-1.jpeg)

### Indentation and nested code

![Nested comments, indentation guides, and template expressions](assets/preview-5.jpeg)

</details>

## Palette and details

- Dracula `#282A36` editor background with darker, opaque surrounding surfaces.
- Purple active-tab backgrounds, a darker number gutter, and slate indentation guides.
- Lavender variables, white properties and template prose, cyan types and JSON keys.
- Green functions and directive arguments, yellow strings, and peach parameters.
- Pale blue inlay hints on blue-slate backgrounds with italic text.
- Separate selection and occurrence backgrounds, with cyan, purple, yellow, green and orange bracket accents.

These colors depend on the syntax captures and semantic information supplied by the selected language and its server.
The theme contains color and text styles; fonts, icons, language servers, formatters, and editor layout follow your own
preferences.

## Install locally

Registry publication is being prepared. To use this version from [GitHub](https://github.com/ersankarimi/dracula-clarity):

Clone or download the repository, then:

1. Open **Extensions** in Zed and choose **Install Dev Extension**.
2. Select this repository's root directory.
3. Open the theme selector and choose **Dracula Clarity**.

No custom Zed build, Rust toolchain, or Node dependency installation is required to use the included theme JSON.

For inlay backgrounds, enable `inlay_hints.show_background`. For rainbow brackets, enable `colorize_brackets`.
`semantic_tokens: "combined"` lets supporting language servers distinguish parameter references and other symbol roles.
These are optional editor preferences; installing a theme does not apply them to your projects automatically.

If moving from personal Dracula overrides, review and remove only the old `theme_overrides.Dracula` entry after
selecting Clarity. Keep unrelated settings. To roll back, select **Dracula** and uninstall **Dracula Clarity**; restore
your saved override if you want the earlier custom palette.

## Development and release notes

The generated theme has been used locally in Zed 1.32.0. The maintainer has accepted the current overall appearance;
manual acceptance and automated validation are documented separately. This is not a complete WCAG audit or a promise
of identical highlighting across languages.

- [Development, formatting, and sample files](docs/development.md)
- [Visual design and language-highlighting limits](docs/visual-design.md)
- [Verification record](docs/verification.md)
- [Publishing and repository layout](docs/publishing.md)
- [Changelog](CHANGELOG.md)

Source files, build scripts, checks and examples live in this repository so the palette can be maintained and rebuilt.
The extension manifest points Zed to the generated `themes/dracula-clarity.json`. Installing the theme does not install
this repository's ESLint setup or apply its development editor settings to another project.

## Credits and license

Personal palette adjustments and packaging by **Ersan Karimi**. The pinned base comes from Dracula for Zed,
originally authored by Ben Hamment.

MIT. The original copyright and permission notice are retained in [LICENSE](LICENSE). See
[third-party notices](THIRD_PARTY_NOTICES.md) for source attribution.
