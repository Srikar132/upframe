// Generates app/tokens.css from design/tokens.json. Run with: npm run tokens
import { readFileSync, writeFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const tokens = JSON.parse(readFileSync(new URL("design/tokens.json", root), "utf8"));

const entries = (object) => Object.entries(object);
const block = (selector, lines) => `${selector} {\n${lines.map((line) => `  ${line}`).join("\n")}\n}`;
const vars = (object, name) => entries(object).map(([key, value]) => `${name(key)}: ${value};`);

const { light, dark, block: blocks } = tokens.color;
const colorVar = (key) => (key === "shadow" ? "--shadow-color" : `--${key}`);

// Old names, kept until every section is migrated.
const aliases = {
  gold: "var(--lime)",
  "gold-foreground": "var(--ink)",
  surface: "var(--lilac)",
  "surface-foreground": "var(--ink)",
};

const base = [
  ...vars(light, colorVar),
  ...vars(blocks, (key) => `--${key}`),
  ...vars(aliases, (key) => `--${key}`),
  `--radius: ${tokens.radius.md};`,
  ...entries(tokens.text).flatMap(([key, style]) => [
    `--type-${key}-size: ${style.size};`,
    `--type-${key}-line: ${style.line};`,
    `--type-${key}-weight: ${style.weight};`,
  ]),
  ...vars(tokens.tracking, (key) => `--type-tracking-${key}`),
  ...vars(tokens.space, (key) => `--space-${key}`),
  ...vars(tokens.border, (key) => `--nb-border-${key}`),
  ...vars(tokens.shadow, (key) => `--nb-offset-${key}`),
  ...vars(tokens.focus, (key) => `--focus-${key}`),
  `--motion-press: ${tokens.motion.press};`,
  `--motion-hover: ${tokens.motion.hover};`,
  `--motion-ease: ${tokens.motion.ease};`,
];

const colorNames = [
  ...Object.keys(light).filter((key) => key !== "shadow"),
  ...Object.keys(blocks),
  ...Object.keys(aliases),
];

const theme = [
  ...colorNames.map((key) => `--color-${key}: var(--${key});`),
  ...vars(tokens.radius, (key) => `--radius-${key}`),
];

const css = [
  "/* Generated from design/tokens.json by scripts/build-tokens.mjs. Do not edit. */",
  block("@theme inline", theme),
  block(":root", base),
  block("html.dark", vars(dark, colorVar)),
].join("\n\n");

writeFileSync(new URL("app/tokens.css", root), `${css}\n`);
console.log("app/tokens.css written");
