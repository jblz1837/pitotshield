import assert from "node:assert/strict";
import { statSync, readFileSync } from "node:fs";

// Executed by npm run build (including the actual Pages production workflow),
// not just the local review workflow. GitHub Pages must serve these directory URLs.
const root = "https://pitotshields.com";
const routes = ["/", "/aircraft-pitot-cover-guide/", "/privacy/"];
const sitemap = readFileSync("out/sitemap.xml", "utf8");
for (const route of routes) {
  const path = route === "/" ? "out/index.html" : `out${route}index.html`;
  assert.ok(statSync(path).size > 1000, `Missing or empty directory export: ${path}`);
  const html = readFileSync(path, "utf8");
  assert.ok(html.includes(`href="${root}${route}"`), `Missing canonical URL for ${route}`);
  assert.ok(sitemap.includes(`<loc>${root}${route}</loc>`), `Missing sitemap URL for ${route}`);
}
console.log("PASS: directory exports and SEO route URLs exist in actual build");
