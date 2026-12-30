// Builds the docs site (index.html) from the markdown pages, so the rules live in one place.
// People read the site; agents read the same markdown files.
// Run: node scripts/build-site.mjs        Check only: node scripts/build-site.mjs --check
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const TEMPLATE = "site/template.html";
const VISUALS = "site/visuals";
const OUTPUT = "index.html";
const REPO_URL = "https://github.com/rzanabusamra22/lvl-hub-design-system/blob/main/";

// Site order. Each entry is a markdown page; AGENTS.md has no front matter, so its details are given here.
const PAGES = [
  { file: "docs/start.md" },
  { file: "docs/brand.md" },
  { file: "docs/logo.md" },
  { file: "docs/colour.md" },
  { file: "docs/typography.md" },
  { file: "docs/arabic.md" },
  { file: "docs/layout.md" },
  { file: "docs/worlds.md" },
  { file: "docs/crew.md" },
  { file: "docs/components.md" },
  { file: "components/Slides/README.md" },
  { file: "components/Button/README.md" },
  { file: "components/TextField/README.md" },
  { file: "components/Select/README.md" },
  { file: "components/Dialog/README.md" },
  { file: "components/Alert/README.md" },
  { file: "docs/tokens.md" },
  { file: "AGENTS.md", meta: { id: "agents", title: "For agents", group: "Reference", lead: "The rules any AI agent follows when it builds for LVL HUB or changes this repo" } },
  { file: "docs/how-we-work.md" },
];
// The character page is filled in by the site script from its own data.
const CHARACTER_PAGE = `<section class="page" data-page="character" data-title="Character" hidden>
<div class="char-hero" id="chHero"></div>
<div class="char-nav" id="chNav"></div>
<div id="chBody"></div>
</section>`;

const ds = JSON.parse(readFileSync("tokens.json", "utf8"));
const ARABIC_LETTER = /[\u0621-\u064A]/g;
const LATIN_LETTER = /[A-Za-z]/g;
const count = (text, pattern) => (text.match(pattern) ?? []).length;
// Numbers don't decide the direction: "3 من 5 خطوات" is Arabic. English that opens with an Arabic word stays English.
const isArabic = (text) => /^[^A-Za-z\u0621-\u064A]*[\u0621-\u064A]/.test(text) && count(text, ARABIC_LETTER) >= count(text, LATIN_LETTER);

const escapeHtml = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);
const slugify = (text) => text.toLowerCase().replace(/<[^>]+>/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function parseFrontMatter(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) return { meta: {}, body: text };
  const meta = Object.fromEntries(match[1].split("\n").map((line) => {
    const at = line.indexOf(":");
    return [line.slice(0, at).trim(), line.slice(at + 1).trim()];
  }));
  return { meta, body: text.slice(match[0].length) };
}

function linkTarget(href) {
  if (href.startsWith("#") || href.startsWith("http")) return href;
  if (href.endsWith(".md")) return REPO_URL + href;
  return href;
}

function inline(text) {
  const codes = [];
  let out = escapeHtml(text).replace(/`([^`]+)`/g, (_, code) => `\u0000${codes.push(code) - 1}\u0000`);
  out = out
    .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => `<a href="${linkTarget(href)}">${label}</a>`);
  return out.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codes[i]}</code>`);
}

const cell = (text) => {
  const html = inline(text.trim());
  return isArabic(text) ? `<span class="ar" lang="ar" dir="rtl">${html}</span>` : html;
};

function renderTable(lines) {
  const rows = lines.filter((l, i) => i !== 1).map((l) => l.replace(/^\||\|$/g, "").split("|"));
  const [head, ...body] = rows;
  return `<div class="tbl-wrap"><table>\n<tr>${head.map((h) => `<th>${inline(h.trim())}</th>`).join("")}</tr>\n${
    body.map((r) => `<tr>${r.map((c) => `<td>${cell(c)}</td>`).join("")}</tr>`).join("\n")}\n</table></div>`;
}

function renderList(items, ordered) {
  const doItem = items.find((i) => i.startsWith("**Do:**"));
  const dontItem = items.find((i) => i.startsWith("**Don't:**"));
  if (doItem && dontItem && !ordered) {
    const rest = items.filter((i) => i !== doItem && i !== dontItem);
    const box = (cls, title, text) => `<div class="dd ${cls}"><h4>${title}</h4><p>${inline(capitalize(text.replace(/^\*\*[^*]+\*\*\s*/, "")))}</p></div>`;
    return `<div class="dodont">${box("do", "Do", doItem)}${box("dont", "Don't", dontItem)}</div>` +
      (rest.length ? renderList(rest, false) : "");
  }
  const tag = ordered ? "ol" : "ul";
  return `<${tag}>${items.map((i) => `<li>${cell(i)}</li>`).join("")}</${tag}>`;
}

function renderMarkdown(body, pageId, toc) {
  const lines = body.split("\n");
  const html = [];
  for (let i = 0; i < lines.length; ) {
    const line = lines[i];
    const visual = line.match(/^<!-- visual: ([a-z0-9-]+) -->$/);
    if (visual) { html.push(renderVisual(visual[1])); i++; continue; }
    if (line.startsWith("```")) {
      const code = [];
      for (i++; i < lines.length && !lines[i].startsWith("```"); i++) code.push(lines[i]);
      html.push(`<pre>${escapeHtml(code.join("\n"))}</pre>`); i++; continue;
    }
    const heading = line.match(/^(#{1,3}) (.*)$/);
    if (heading) {
      const level = heading[1].length;
      if (level === 1) { i++; continue; } // the page title comes from front matter
      const text = heading[2];
      const id = `${pageId}-${slugify(text)}`;
      if (level === 2) toc.push({ id, text });
      html.push(`<h${level} id="${id}">${inline(text)}</h${level}>`); i++; continue;
    }
    if (line.startsWith("|")) {
      const block = [];
      for (; i < lines.length && lines[i].startsWith("|"); i++) block.push(lines[i]);
      html.push(renderTable(block)); continue;
    }
    const listMark = line.match(/^(- |\d+\. )/);
    if (listMark) {
      const ordered = listMark[1] !== "- ";
      const items = [];
      for (; i < lines.length && /^(- |\d+\. )/.test(lines[i]); i++) items.push(lines[i].replace(/^(- |\d+\. )/, ""));
      html.push(renderList(items, ordered)); continue;
    }
    if (line.startsWith("> ")) { html.push(`<div class="callout rule"><span class="ic">i</span><div><p>${inline(line.slice(2))}</p></div></div>`); i++; continue; }
    if (line.trim() === "") { i++; continue; }
    const para = [];
    for (; i < lines.length && lines[i].trim() !== "" && !/^(#|\||- |\d+\. |```|<!--|> )/.test(lines[i]); i++) para.push(lines[i]);
    html.push(`<p>${cell(para.join(" "))}</p>`);
  }
  return html.join("\n");
}

// Visuals built from tokens.json, so values are never copied by hand
const GENERATED = {
  "type-screen": () => {
    const group = ds.type.groups.find((g) => g.name === "Screen");
    const stack = (family) => `var(--font-${family})`;
    return `<div class="tbl-wrap"><table>\n<tr><th>Token</th><th>Size / line</th><th>Weight</th><th>Use</th></tr>\n${group.styles.map((s) =>
      `<tr><td><code>${s.name}</code></td><td>${parseFloat(s.fontSize)} / ${parseFloat(s.lineHeight)}</td><td>${s.fontWeight}</td><td><span style="font-family:${stack(s.family)};font-weight:${s.fontWeight}">${escapeHtml(s.usage)}</span></td></tr>`).join("\n")}\n</table></div>`;
  },
};

function renderVisual(name) {
  if (GENERATED[name]) return GENERATED[name]();
  const file = `${VISUALS}/${name}.html`;
  if (!existsSync(file)) throw new Error(`Missing visual "${name}" (expected ${file})`);
  return readFileSync(file, "utf8");
}

function renderPage({ file, meta: given }) {
  const { meta: front, body } = parseFrontMatter(readFileSync(file, "utf8"));
  const meta = { ...front, ...given };
  const toc = [];
  const content = renderMarkdown(body, meta.id, toc);
  const status = meta.status ? `<div class="meta-row"><span class="status ${
    { Stable: "st-stable", "In review": "st-review" }[meta.status] || "st-draft"}">${meta.status}</span></div>` : "";
  const tocHtml = toc.length > 1 ? `<div class="toc">${toc.map((t) => `<a href="#${meta.id}" data-jump="${t.id}">${inline(t.text)}</a>`).join("")}</div>` : "";
  const isHome = meta.id === "home";
  const head = isHome ? "" : `<div class="page-head"><span class="eyebrow">${meta.group}</span><h1>${inline(meta.title)}</h1>${status}<p class="lead">${inline(meta.lead)}</p>${tocHtml}</div>`;
  const source = `<p class="count source-note">Source: <a href="${REPO_URL}${file}"><code>${file}</code></a></p>`;
  return { meta, html: `<section class="page" data-page="${meta.id}" data-title="${escapeHtml(meta.title)}"${isHome ? "" : " hidden"}>\n${head}\n${content}\n${source}\n</section>` };
}

const pages = PAGES.map(renderPage);
const navGroups = [];
for (const { meta } of pages) {
  let group = navGroups.find((g) => g[0] === meta.group);
  if (!group) navGroups.push(group = [meta.group, []]);
  group[1].push([meta.id, meta.id === "home" ? "Overview" : meta.title.replace(/ [\u0600-\u06FF].*$/, "")]);
  if (meta.id === "crew") ["ziko:Ziko", "dana:Dana", "abu-lvl:Abu LvL", "al-ostaz:Al-Ostaz", "shams:Captain Shams"]
    .forEach((pair) => group[1].push(pair.split(":")));
}

const template = readFileSync(TEMPLATE, "utf8");
const site = template
  .replace("<!--PAGES-->", pages.map((p) => p.html).join("\n") + "\n" + CHARACTER_PAGE)
  .replace("/*NAV*/", `const NAV=${JSON.stringify(navGroups)};`);

if (process.argv.includes("--check")) {
  if (!existsSync(OUTPUT) || readFileSync(OUTPUT, "utf8") !== site) {
    console.error("Out of date: index.html. Run: node scripts/build-site.mjs");
    process.exit(1);
  }
  console.log("index.html matches the markdown pages");
} else {
  writeFileSync(OUTPUT, site);
  console.log(`Built ${OUTPUT} from ${pages.length} pages`);
}
