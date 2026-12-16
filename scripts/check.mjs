import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import process from "node:process";
import TOML from "@iarna/toml";
import Ajv from "ajv";
import { buildTheme, readJSON, root } from "./build-theme.mjs";

const manifest = TOML.parse(readFileSync(resolve(root, "extension.toml"), "utf8"));
assert.equal(manifest.id, "dracula-clarity-theme");
assert.equal(manifest.version, readJSON("package.json").version);
assert.deepEqual(manifest.authors, ["Ersan Karimi"]);
assert.equal(manifest.languages?.length ?? 0, 0, "The theme must not change language behavior.");
const family = readJSON("themes/dracula-clarity.json");
assert.deepEqual(family, buildTheme(), "Generated theme is stale; run pnpm build.");
const validate = new Ajv({ strict: false, allErrors: true }).compile(readJSON("schemas/theme-v0.2.0.json"));
assert(validate(family), JSON.stringify(validate.errors, null, 2));
const style = family.themes[0].style;
assert.equal(style["background.appearance"], "opaque");
for (const key of [
  "background",
  "panel.background",
  "editor.background",
  "editor.gutter.background",
  "title_bar.background",
  "title_bar.inactive_background",
  "tab_bar.background",
  "tab.active_background",
  "tab.inactive_background",
  "status_bar.background",
  "surface.background",
  "elevated_surface.background",
]) {
  assert.match(style[key], /^#[0-9a-f]{6}ff$/i, `${key} must remain opaque.`);
}

function luminance(hex) {
  const rgb = [1, 3, 5].map(i => Number.parseInt(hex.slice(i, i + 2), 16) / 255);
  return rgb.reduce(
    (sum, v, i) => sum + (v <= 0.04045
      ? v / 12.92
      : ((v + 0.055) / 1.055) ** 2.4) * [0.2126, 0.7152, 0.0722][i],
    0,
  );
}
function contrast(a, b) {
  const [low, high] = [
    luminance(a),
    luminance(b),
  ].sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
}
const pairs = readJSON("source/contrast-pairs.json");
const ratios = pairs.map(([fg, bg, target]) => {
  const foreground = fg.startsWith("syntax.")
    ? style.syntax[fg.slice(7)].color
    : style[fg];
  assert.match(foreground, /^#[0-9a-f]{6}(ff)?$/i, `${fg} requires compositing before measurement.`);
  assert.match(style[bg], /^#[0-9a-f]{6}(ff)?$/i, `${bg} requires compositing before measurement.`);
  const ratio = contrast(foreground, style[bg]);
  assert(ratio >= target, `${fg} on ${bg}: ${ratio.toFixed(2)} < ${target}`);
  return { fg, bg, target, ratio };
});
console.log(
  `Schema, manifest, reproducible output, opaque surfaces, and ${pairs.length} configured color pairs passed.`,
);
console.log(
  `Minimum checked text contrast: ${Math.min(...ratios.filter(r => r.target === 4.5).map(r => r.ratio)).toFixed(2)}:1. This is not a complete WCAG audit.`,
);

if (process.argv.includes("--publish")) {
  assert.match(
    manifest.repository ?? "",
    /^https:\/\/github\.com\/[^/]+\/[^/]+$/,
    "Add the real public repository URL to extension.toml first.",
  );
  assert(existsSync(resolve(root, "assets/preview-4.jpeg")), "Capture a real Zed preview before publishing.");
  assert.equal(
    readJSON("docs/verification.json").publicationCommitVerified,
    true,
    "Re-test the exact commit to be submitted, then record that verification.",
  );
  console.log("Publication metadata checks passed; this does not submit or publish anything.");
}
