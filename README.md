# Dracula Clarity

A personal take on Dracula for Zed by **Ersan Karimi**, with layered charcoal surfaces, lavender code, and cyan accents.

I put this together while moving my day-to-day workflow to Zed. It reflects my preference for opaque charcoal
surfaces, lavender variables, cyan accents, and a touch of purple in the interface. I'm sharing it in case the same
combination suits your setup.

## Screenshots

![Dracula Clarity in Zed with a Vue example](screenshots/preview-4.jpeg)

<details>
<summary>More screenshots</summary>

### TypeScript

![TypeScript syntax and public sample data](screenshots/preview-3.jpeg)

### Parameters and inlay hints

![Parameter references and inlay hints](screenshots/preview-2.jpeg)

### Diagnostics

![Intentional TypeScript errors used to preview diagnostic colors](screenshots/preview-1.jpeg)

### Indentation

![Nested comments, indentation guides, and template expressions](screenshots/preview-5.jpeg)

</details>

The screenshots use sample code from the theme's development. The diagnostic errors shown are intentional.

## Install locally

Clone or download [this repository](https://github.com/ersankarimi/dracula-clarity), then:

1. Open **Extensions** in Zed and choose **Install Dev Extension**.
2. Select this repository's root directory.
3. Open the theme selector and choose **Dracula Clarity**.

The theme can be used as a local dev extension. It has not been submitted to the Zed extension registry.

## Personal preferences

The palette includes lavender variables, neutral properties, cyan types and JSON keys, green functions, yellow strings,
and peach parameters. Exact highlighting depends on the selected language and the information its server supplies.

For parameter-reference highlighting, rainbow brackets, and inlay backgrounds, these optional preferences can be added
to your own Zed settings:

```json
{
  "semantic_tokens": "combined",
  "colorize_brackets": true,
  "inlay_hints": {
    "enabled": true,
    "show_background": true
  },
  "global_lsp_settings": {
    "semantic_token_rules": [
      {
        "token_type": "parameter",
        "style": ["variable.parameter"]
      }
    ]
  }
}
```

Merge the settings you want with your existing preferences. The theme does not apply them automatically. If semantic
colors do not refresh, use **editor: restart language server** in Zed's command palette.

## Customize

Edit `themes/dracula-clarity.json` directly to adjust colors and text styles. Reload the dev extension or restart Zed
to view your changes. This repository has no build step or dependency installation requirement.

The theme's identity and metadata are in `extension.toml`. Indentation and line endings are described in `.editorconfig`.

## Credits and license

This personal variation is based on [Dracula for Zed](https://github.com/dracula/zed), installed version 1.1.2,
originally authored by Ben Hamment. Original theme copyright (c) 2023 Dracula Theme.

Palette adjustments and packaging copyright (c) 2026 **Ersan Karimi**.

MIT. The original copyright and permission notice are preserved in [LICENSE](LICENSE).
