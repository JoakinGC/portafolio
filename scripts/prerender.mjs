// Genera en dist/ el HTML de cada página e idioma, sitemap.xml y 404.html.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const rootDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(rootDir, "dist");
const ssrDir = join(rootDir, "dist-ssr");

const { render, getMeta, getJsonLd, pathFor, PAGES, LANGS, DEFAULT_LANG, SITE_URL } = await import(
  pathToFileURL(join(ssrDir, "entry-server.js")).href
);
const template = await readFile(join(dist, "index.html"), "utf8");

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const alternates = (page) => [
  ...LANGS.map((l) => [l, SITE_URL + pathFor(page, l)]),
  ["x-default", SITE_URL + pathFor(page, DEFAULT_LANG)],
];

const head = (page, lang) => {
  const { title, description, canonical, image } = getMeta(page, lang);
  if (page === "notFound") {
    return `<title>${esc(title)}</title>\n    <meta name="robots" content="noindex" />`;
  }
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    ...alternates(page).map(([l, href]) => `<link rel="alternate" hreflang="${l}" href="${href}" />`),
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Joaquín Contreras" />`,
    `<meta property="og:locale" content="${lang === "es" ? "es_ES" : "en_US"}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(getMeta("home", lang).title)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  if (page === "home") {
    const json = JSON.stringify(getJsonLd(lang)).replace(/</g, "\\u003c");
    tags.push(`<script type="application/ld+json">${json}</script>`);
  }
  return tags.join("\n    ");
};

const write = async (file, page, lang, url) => {
  const body = await render(url);
  const html = template
    .replace('<html lang="es"', `<html lang="${lang}"`)
    .replace(/<!--head-->[\s\S]*<!--\/head-->/, () => head(page, lang))
    .replace("<!--app-->", () => body);
  await mkdir(dirname(join(dist, file)), { recursive: true });
  await writeFile(join(dist, file), html);
  console.log(`prerender ${file}`);
};

const urls = [];
for (const lang of LANGS) {
  for (const page of Object.keys(PAGES)) {
    const path = pathFor(page, lang);
    await write(path === "/" ? "index.html" : `${path.slice(1)}.html`, page, lang, path);
    const links = alternates(page)
      .map(([l, href]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${href}" />`)
      .join("\n");
    urls.push(`  <url>\n    <loc>${SITE_URL + path}</loc>\n${links}\n  </url>`);
  }
}
await write("404.html", "notFound", DEFAULT_LANG, "/404");

await writeFile(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`
);
await rm(ssrDir, { recursive: true, force: true });
