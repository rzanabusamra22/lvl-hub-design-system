// Safety checks for the design system. Run before every commit: node scripts/check.mjs
// Exits with an error if anything an agent or a person could get wrong has slipped in.
import { readFileSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";

const NAME_PATTERN = /^[a-z0-9][a-z0-9-]{0,63}$/;
const COLOR_PATTERN = /^(#[0-9A-Fa-f]{6}|rgba?\([0-9.,\s]+\)|\{[a-z0-9-]+\})$/;
const STATUSES = ["Stable", "Proposed"];
const MIN_TEXT_CONTRAST = 4.5;
// Pages stay short enough to read in a couple of minutes (code examples and pictures don't count)
const MAX_WORDS_PER_PAGE = 450;
// Text/background pairs that must stay readable in BOTH themes: [text token, background token]
const REQUIRED_PAIRS = [
  ["on-accent", "accent"],
  ["on-critical", "critical"],
  ["text-primary", "surface-page"],
  ["text-body", "surface-page"],
  ["text-muted", "surface-page"],
  ["text-primary", "surface-card"],
  ["text-muted", "surface-card"],
  ["orange-text", "surface-page"],
  ["critical-text", "surface-page"],
];
// Brand colours must be written as var(--name) in index.html, never as raw hex inside styles
const BRAND_HEX = ["#F25C14", "#182240", "#A150F2", "#4E41A6", "#C7D93D"];

const problems = [];
const ds = JSON.parse(readFileSync("tokens.json", "utf8"));
const colors = ds.color.tokens;
const byName = new Map(colors.map((t) => [t.name, t]));

// 1. Every token: valid unique name, a usage note, a known status
const allTokens = [...colors, ...ds.spacing.tokens, ...ds.radius.tokens, ...ds.border.tokens, ...ds.breakpoint.tokens, ...ds.duration.tokens, ...ds.type.familyTokens,
  ...ds.type.groups.flatMap((g) => g.styles)];
const seen = new Set();
for (const t of allTokens) {
  if (!NAME_PATTERN.test(t.name)) problems.push(`Bad token name: "${t.name}"`);
  if (seen.has(t.name)) problems.push(`Duplicate token name: ${t.name}`);
  seen.add(t.name);
  if (!t.usage) problems.push(`${t.name} has no usage note`);
  if (!STATUSES.includes(t.status)) problems.push(`${t.name} has status "${t.status}" (use Stable or Proposed)`);
}

// 2. Colour values are hex, rgb(a) or an alias of a colour that exists
const valuesOf = (t) => (typeof t.value === "string" ? [t.value] : Object.values(t.value));
for (const t of colors) for (const v of valuesOf(t)) {
  if (!COLOR_PATTERN.test(v)) problems.push(`${t.name} has an unreadable colour value "${v}"`);
  if (v.startsWith("{") && !byName.has(v.slice(1, -1))) problems.push(`${t.name} points to missing token ${v}`);
}

// 3. Contrast of required pairs in light and dark
const resolve = (name, theme) => {
  const t = byName.get(name);
  const v = typeof t.value === "string" ? t.value : t.value[theme] ?? t.value.light;
  return v.startsWith("{") ? resolve(v.slice(1, -1), theme) : v;
};
const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
for (const theme of ["light", "dark"]) for (const [text, ground] of REQUIRED_PAIRS) {
  const ratio = contrast(resolve(text, theme), resolve(ground, theme));
  if (ratio < MIN_TEXT_CONTRAST) problems.push(`${text} on ${ground} is ${ratio.toFixed(2)}:1 in ${theme} (needs ${MIN_TEXT_CONTRAST}:1)`);
}

// 4. Generated files are up to date
try { execFileSync("node", ["scripts/build.mjs", "--check"], { stdio: "pipe" }); }
catch (e) { problems.push(String(e.stderr || e.message).trim()); }

// 4b. The docs site is up to date with the markdown pages
try { execFileSync("node", ["scripts/build-site.mjs", "--check"], { stdio: "pipe" }); }
catch (e) { problems.push(String(e.stderr || e.message).trim()); }

// 4c. Every page stays under the word limit
const pageFiles = [
  ...readdirSync("docs").filter((f) => f.endsWith(".md")).map((f) => `docs/${f}`),
  ...readdirSync("components").map((d) => `components/${d}/README.md`),
];
for (const file of pageFiles) {
  const words = readFileSync(file, "utf8")
    .replace(/^---\n[\s\S]*?\n---\n/, "").replace(/```[\s\S]*?```/g, "").replace(/<!--[\s\S]*?-->/g, "")
    .match(/[\p{L}\p{N}'’-]+/gu) ?? [];
  if (words.length > MAX_WORDS_PER_PAGE) problems.push(`${file} has ${words.length} words (limit ${MAX_WORDS_PER_PAGE}). Cut, or split the page`);
}

// 5. No raw brand hex inside styles in index.html (shown-as-text examples are fine)
// Code examples (<pre>) may show a raw value on purpose, as a "Don't"
const html = readFileSync("index.html", "utf8").replace(/<pre>[\s\S]*?<\/pre>/g, "");
const styleChunks = [...html.matchAll(/style="[^"]*"|style:[^;"]*|background:[^;"}]*|color:[^;"}]*/g)].map((m) => m[0]);
for (const hex of BRAND_HEX) {
  const hits = styleChunks.filter((c) => c.toUpperCase().includes(hex)).length;
  if (hits) problems.push(`index.html uses raw ${hex} in ${hits} style(s); use the token instead`);
}

if (problems.length) {
  console.error(`✗ ${problems.length} problem(s):\n- ` + problems.join("\n- "));
  process.exit(1);
}
console.log(`✓ All checks passed: ${allTokens.length} tokens, ${REQUIRED_PAIRS.length * 2} contrast pairs, ${pageFiles.length} pages under ${MAX_WORDS_PER_PAGE} words, generated files fresh, no raw brand hex`);
