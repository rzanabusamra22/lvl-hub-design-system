// Builds tokens.css and tokens.js from tokens.json, the single source of truth.
// Run: node scripts/build.mjs        Check only (fails if outputs are stale): node scripts/build.mjs --check
import { readFileSync, writeFileSync } from "node:fs";

const SOURCE = "tokens.json";
const CSS_OUT = "tokens.css";
const JS_OUT = "tokens.js";
const FONT_STACKS = { display: "--font-display", text: "--font-text", mono: "--font-mono", ar: "--font-ar" };

const ds = JSON.parse(readFileSync(SOURCE, "utf8"));

const lightOf = (token) => (typeof token.value === "string" ? token.value : token.value.light);
const darkOf = (token) => (typeof token.value === "string" ? token.value : token.value.dark ?? token.value.light);
const toCss = (value) => (value.startsWith("{") ? `var(--${value.slice(1, -1)})` : value);
const declare = (name, value, indent) => `${indent}--${name}: ${toCss(value)};`;

function buildCss() {
  const colors = ds.color.tokens;
  const structural = [...ds.spacing.tokens, ...ds.radius.tokens, ...ds.border.tokens, ...ds.breakpoint.tokens, ...ds.duration.tokens];
  const themed = colors.filter((t) => darkOf(t) !== lightOf(t));
  const fonts = Object.entries(FONT_STACKS).map(([key, name]) => `  ${name}: ${ds.type.families[key]};`);
  const darkLines = (indent) => themed.map((t) => declare(t.name, darkOf(t), indent)).join("\n");

  return [
    `/* LVL HUB tokens v${ds.version}. Generated from tokens.json by scripts/build.mjs. Don't edit by hand. */`,
    ":root {",
    ...colors.map((t) => declare(t.name, lightOf(t), "  ")),
    ...structural.map((t) => declare(t.name, t.value, "  ")),
    ...fonts,
    "}",
    "/* Dark: follows the device unless a page sets data-theme=\"light\" */",
    "@media (prefers-color-scheme: dark) {",
    '  :root:not([data-theme="light"]) {',
    darkLines("    "),
    "  }",
    "}",
    "/* Dark: when a page sets data-theme=\"dark\" */",
    ':root[data-theme="dark"] {',
    darkLines("  "),
    "}",
    "",
  ].join("\n");
}

const buildJs = () =>
  `/* Generated from tokens.json by scripts/build.mjs. Don't edit by hand. */\nwindow.LVL_DS = ${JSON.stringify(ds)};\n`;

const outputs = { [CSS_OUT]: buildCss(), [JS_OUT]: buildJs() };

if (process.argv.includes("--check")) {
  const stale = Object.entries(outputs).filter(([file, text]) => {
    try { return readFileSync(file, "utf8") !== text; } catch { return true; }
  });
  if (stale.length) {
    console.error(`Out of date: ${stale.map(([f]) => f).join(", ")}. Run: node scripts/build.mjs`);
    process.exit(1);
  }
  console.log("tokens.css and tokens.js match tokens.json");
} else {
  for (const [file, text] of Object.entries(outputs)) writeFileSync(file, text);
  console.log(`Built ${CSS_OUT} and ${JS_OUT} from ${SOURCE} (v${ds.version})`);
}
