# Visual design

The Dracula editor background stays `#282A36`. Pink keywords, green functions, cyan types and neutral properties, yellow strings,
and purple constants remain part of the established syntax. Comments retain the brighter Clarity lavender instead of the
dimmer Classic comment token. The Classic current-line color is not painted across the full line: a restrained
background keeps code and diagnostics distinct.

| Area                                            | Source token                                                     | Choice                                                          |
| ----------------------------------------------- | ---------------------------------------------------------------- | --------------------------------------------------------------- |
| Active tab                                      | `tab.active_background`                                          | Muted purple `#3B324F`, visibly separate from inactive tabs     |
| Inactive tabs / tab strip                       | `tab.inactive_background` / `tab_bar.background`                 | Dark charcoal `#1C1D26` / `#191A21`                             |
| Inlay hints                                     | `syntax.hint`                                                    | Pale blue `#BED0EE` on blue slate `#354357`, italic, weight 400 |
| Number gutter                                   | `editor.gutter.background`                                       | `#20212B`, darker than the code surface                         |
| Line numbers                                    | `editor.line_number` / `editor.active_line_number`               | Lavender labels with a cyan active number                       |
| Fixed indent guides                             | `editor.indent_guide` / `editor.indent_guide_active`             | More visible slate guides and a purple active guide             |
| Selected text                                   | `players[0].selection`                                           | Solid purple `#44355D`                                          |
| Other selected-text matches / matching brackets | `editor.document_highlight.bracket_background`                   | Blue slate `#363B52`                                            |
| Symbol reads / writes                           | `editor.document_highlight.read_background` / `write_background` | Separate cool slate and muted purple backgrounds                |
| Search matches                                  | `search.match_background`                                        | `#3B3B51`, separate from the normal line surface                |
| Rainbow brackets                                | `accents`                                                        | Cyan, purple, yellow, green, orange; no red                     |

Other word occurrences are visual references, not extra editing cursors. Zed 1.32.0 uses the bracket-background token
for selected-text occurrence highlights too; there is no independent selection-occurrence color token in this theme
schema. Rainbow brackets follow nesting, so one function call is not guaranteed the same color at every nesting depth.
With colorization disabled, bracket punctuation retains its neutral foreground (including the current Vue preference).

The gutter uses a different surface and stronger guides; this does not add an unsupported gutter-border setting. The
theme also does not change settings such as `selection_highlight` or `colorize_brackets`.

Tab state is communicated through the background. With `tabs.git_status` enabled, green filenames can appear in both
active and inactive tabs because they indicate Git state. This revision preserves that preference and uses only
supported tab-background theme keys; it does not add unsupported tab-specific text or underline keys.

## JSON and JSONC

The native JSON and JSONC grammars provide the dedicated `property.json_key` capture. Clarity gives it cyan `#8BE9FD`
with normal font style, while generic `property` and `variable.member` remain neutral white for TypeScript and other
code. This allows JSON keys to stand apart from yellow string values without undoing the code-property distinction.

Other value and bracket styles are unchanged. Review `examples/preview.jsonc` after building. The current source
includes contrast-pair definitions for the new key capture, but those checks have not been run by the agent.

Source: [Zed v1.32.0 JSON query](https://github.com/zed-industries/zed/blob/v1.32.0/crates/grammars/src/json/highlights.scm).

## Variables and template text

| Role | Theme capture | Choice |
| --- | --- | --- |
| Ordinary variables | `variable` | Lavender `#C9A7FF` |
| Interface/object properties and member accesses | `property`, `variable.member` | Neutral white `#F8F8F2` |
| Type and interface names | `type` | Cyan `#8BE9FD` |
| Plain Vue template prose | `embedded` | Neutral white `#F8F8F2` |

In Vue, injected TypeScript identifiers inside `{{ greeting }}`, `:title="name"`, and inline handlers should follow the
variable style. Ordinary prose remains white. Functions retain green, parameters retain peach, and string literals
retain yellow. `profile.displayName` should distinguish a lavender object reference from a neutral property name.

### Parameter declarations and references

The native syntax query recognizes parameter declarations as `variable.parameter`, but ordinary references inside the
function remain generic `variable` identifiers. Theme colors alone therefore cannot reliably connect every reference
back to its declaration.

This repository now opts regular JavaScript, TypeScript, TSX and Vue into Zed's `combined` semantic-token mode. A
repository-local semantic rule maps the LSP `parameter` token to `variable.parameter`, keeping the theme as the color
authority. The intended result for `announce(message, repeat)` is peach parameter names at the declaration and at their
uses inside that function. A separate outer `const message` stays lavender because it is a different symbol.

This depends on language-server semantic information and remains pending native review. Restart the language server if
required. The public theme does not install editor settings into other projects, and the value-import limit below
remains separate.

### Value-import limitation

The native Zed 1.32.0 TypeScript highlight query captures ordinary import names as `variable`, just like other variable
identifiers. It has separate type-import rules, but no distinct ordinary value-import capture. Consequently,
`import { computed, ref }` receives the variable color too. Adding an unused `variable.import` style to a theme does not
create that missing capture.

The installed TypeScript 5.9.3 semantic-token classifier also skips identifiers inside import clauses, so semantic token
settings do not supply the missing distinction for this setup. A theme-only package cannot promise white value-import
names while keeping ordinary variables lavender. Achieving that exact distinction requires a language-highlighting
change outside this theme's scope; no core files, daily language registrations or sibling extensions were changed.

Source reference: [native TypeScript query at Zed v1.32.0](https://github.com/zed-industries/zed/blob/v1.32.0/crates/grammars/src/typescript/highlights.scm).

The theme styles captures supplied by Zed and its language providers. Exact coverage depends on the selected language
and provider. Review the regular Vue and TypeScript languages after building; the sibling Enhanced variants are not
required. The maintainer has accepted the overall appearance and supplied updated screenshots. Exact-release automated checks
and individual behavior coverage remain recorded separately.

## Inlay hints and Vue event handlers

Keep enabled hints, including Vue's virtual `$event =>` prefix in inline handlers. The goal is to distinguish editor
annotations from actual source text. A dedicated blue-slate background, pale blue foreground and regular-weight italic
text establish that distinction without changing the green directive/attribute syntax. In `@click="name = 'Zed'"`, the
generated `$event =>` should visibly read as an annotation between the real quotation mark and the real expression.

The official Vue grammar captures the `@` prefix separately from the `click` argument. The prefix uses
`punctuation.delimiter`, while the argument uses `attribute`. Clarity now makes delimiter punctuation neutral `#F8F8F2`,
while the argument stays green. The same capture covers Vue's `:` and `#` shorthand prefixes and attribute `=`; other
languages using this capture also receive neutral delimiters. This is a theme-level choice, not a modification to the
installed Vue grammar.

Zed 1.32.0 builds the inlay style from the `hint` syntax capture. Parameter, type and other hints share this theme
style; the theme cannot assign a separate color to each kind. Visibility follows the user's existing inlay-hint
settings. Keep `inlay_hints.show_background` enabled to see this background. This source revision does not disable Vue
inline-handler hints, change the visible hint categories, or insert text into the example source. Diagnostic hint colors
remain separate from this inlay style.

The hint background is a text-run background, not a configurable pill border or separate widget. The maintainer has
accepted the overall appearance. Detailed interaction coverage and the latest automated contrast output are recorded
separately in the [verification report](verification.md).

## Reproducible release review

Use this checklist for repeatable review. Overall maintainer acceptance does not imply that every individual case below
has been executed.

1. Run `pnpm build` and `pnpm check` in this repository, then reload the dev extension in Zed (or restart Zed).
2. Review `examples/visual-review.ts`: compare column zero with nested multiline comments; place the caret inside nested
   function calls; select one complete `status` word and compare the remaining matches.
3. A selected word must stand apart from references to that word. Typing replaces only the selection unless you
   explicitly added other cursors. Check references on the active line and on other lines.
4. Verify that the original red diagnostic underline remains visible and distinguishable from normal brackets.
5. Open three files and switch between their tabs. The purple background must follow the active file, including when all
   three names have the same Git color. Check hover and inactive panes too.
6. Open `examples/Preview.vue` with the regular Vue language selected. Confirm `$event =>` stays visible inside the
   click handler and has the new hint style. Check the template hint before `greeting` too, if the server supplies it.
7. Open `examples/hint-review.ts` with the regular TypeScript language selected and parameter hints enabled in its
   language server. Confirm labels are recognizable annotations, not source text. Verify both hovered and selected hint
   states.
8. Keep the README gallery and `assets/preview-1.jpeg` through `assets/preview-5.jpeg` aligned with the release palette.
   Screenshot review and historical automated results are separate evidence; update the verification record only for
   checks actually performed.

References: [theme schema](https://zed.dev/schema/themes/v0.2.0.json),
[selection highlighting](https://zed.dev/docs/reference/all-settings#selection-highlight),
[bracket coloring](https://zed.dev/docs/reference/all-settings#colorize-brackets).
