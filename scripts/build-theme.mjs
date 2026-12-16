import { readFileSync, writeFileSync } from "node:fs";
import process from "node:process";
import { fileURLToPath } from "node:url";

export const root = fileURLToPath(new URL("../", import.meta.url));
export const readJSON = path => JSON.parse(readFileSync(new URL(path, new URL("../", import.meta.url)), "utf8"));

export function buildTheme() {
  const base = readJSON("source/dracula-1.1.2.json");
  const overrides = readJSON("source/clarity-overrides.json");
  // Zed combines syntax overrides by capture and by property, not as one replacement object.
  const syntax = structuredClone(base.syntax);
  for (const [capture, properties] of Object.entries(overrides.syntax ?? {})) {
    syntax[capture] = {
      ...syntax[capture],
      ...properties,
    };
  }
  return {
    $schema: "https://zed.dev/schema/themes/v0.2.0.json",
    name: "Dracula Clarity",
    author: "Ersan Karimi",
    themes: [
      {
        name: "Dracula Clarity",
        appearance: "dark",
        style: {
          ...base,
          ...overrides,
          syntax,
        },
      },
    ],
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(
    new URL("../themes/dracula-clarity.json", import.meta.url),
    `${JSON.stringify(buildTheme(), null, 2)}\n`,
  );
  console.log("Built Dracula Clarity from the pinned Dracula source and curated overrides.");
}
