# Verification record

Dracula Clarity has maintainer acceptance for its current appearance. The [public repository](https://github.com/ersankarimi/dracula-clarity)
has been created, and the maintainer has supplied five updated screenshots. Exact release verification is still pending.
The [machine-readable record](verification.json) retains the detailed history.

## Current status

| Area | Status | Evidence and boundary |
| --- | --- | --- |
| Overall appearance | Accepted by maintainer | General visual acceptance after the variable, parameter, JSON and interface refinements; individual cases are not all independently verified. |
| Screenshot gallery | Updated and visually reviewed | Five supplied JPEGs show Vue, TypeScript, parameters/hints, intentional diagnostics, and nested code in the theme workspace. Primary image: `assets/preview-4.jpeg`. |
| Public repository | Created | GitHub metadata confirms public visibility for `ersankarimi/dracula-clarity`. It reported size 0 at this review; source upload remains a maintainer step. |
| Manifest URL | Added locally | `repository` now points to the actual public GitHub URL. |
| Development tooling | Passed, maintainer output | `pnpm format` and ESLint with zero warnings completed without reported errors. Earlier five reported lint issues are historical. |
| Current color checks | Passed, maintainer output | Schema, manifest, reproducible output, opaque surfaces and 488 configured pairs passed. Minimum checked text contrast: 4.51:1; not a complete WCAG audit. |
| Release candidate | Not verified | `publicationCommitVerified` remains false; testing a working folder does not identify the commit that will be submitted. |
| Registry submission | Not made | No PR or registry publication was performed. |

## Screenshot scope

- `preview-4.jpeg`: Vue script/template, directive and variable colors.
- `preview-3.jpeg`: TypeScript source and public synthetic sample data.
- `preview-2.jpeg`: parameter declarations/references and distinct inlay hints.
- `preview-1.jpeg`: intentional type errors from the diagnostic fixture, not a failed theme validation.
- `preview-5.jpeg`: nested comments, indentation guides and template expressions.

The agent inspected the supplied image files without editing them. This does not establish every hover interaction,
server behavior, language capture, display condition or accessibility case. JSON color acceptance is maintainer-reported;
there is no JSON-specific screenshot in this set.

## Historical checks

Before later palette refinements, automated checks passed the theme schema, manifest, reproducible output, opaque
structural surfaces, and 349 selected color pairs, with a reported minimum checked text contrast of 4.56:1. The native
inspection used Zed 1.32.0. Those results apply to that earlier palette, not the current 488-pair source. Neither result
would constitute a complete WCAG audit.

## Current automated evidence

The maintainer supplied successful output for `pnpm format` and `pnpm check`. The latter ran
`eslint . --max-warnings=0` followed by `node scripts/check.mjs`, reporting:

```text
Schema, manifest, reproducible output, opaque surfaces, and 488 configured color pairs passed.
Minimum checked text contrast: 4.51:1. This is not a complete WCAG audit.
```

The agent recorded this output without rerunning the commands. It verifies the checked working tree; a release commit
has not yet been created or identified. The 4.51:1 figure is the minimum among checked text pairs, not a measure of every
possible interface state or all accessibility requirements.

## Finishing the release record

1. Commit and push the reviewed files and supplied images to the public repository. Read-only Git inspection found no
   existing commits and no local remote; neither was created by the agent.
2. Test the exact release candidate in Zed and record its identity and the checks actually performed. Use the
   [visual review checklist](visual-design.md#reproducible-release-review) as needed.
3. Only then record exact-release verification and run the publication guard. Follow the
   [publishing guide](publishing.md) for registry submission.

The public examples and their expected diagnostic behavior are documented in
[development notes](development.md#example-files-and-vue-diagnostics).

This metadata update changed no theme colors or generated theme output. No install, format, lint, build, check, native UI
session, remote setup, commit, push or PR submission was performed by the agent.
