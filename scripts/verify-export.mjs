import { readFileSync, statSync } from "node:fs";
import assert from "node:assert/strict";
import { join } from "node:path";
import { staticProjectSlugs } from "../src/lib/routes.js";
import { isFirebaseConfigured } from "../src/lib/firebase.js";
import pkg from "../package.json" with { type: "json" };

const { version } = pkg;
assert.ok(isFirebaseConfigured, "Missing Firebase configuration. Check NEXT_PUBLIC_FIREBASE_* before deploying.");
const revision = process.env.GITHUB_SHA || "local";
const routes = [
  "", "projects", "projects/view", "contact", "github", "experience", "achievements", "certificates",
  "admin", "admin/login", "admin/dashboard", "admin/messages", "admin/skills", "admin/experiences",
  "admin/achievements", "admin/projects", "admin/repositories", "admin/certificates",
  ...staticProjectSlugs.map((slug) => `projects/${slug}`)
];
const assets = new Set(["images/nazario-portrait.jpeg", "404.html"]);
for (const route of routes) {
  const path = join("out", route, "index.html");
  const html = readFileSync(path, "utf8");
  assert.ok(html.includes(`name="portfolio-version" content="${version}"`), `Stale version at ${path}`);
  assert.ok(html.includes(`name="portfolio-revision" content="${revision}"`), `Wrong revision at ${path}`);
  if (route.startsWith("admin")) assert.match(html, /name="robots" content="noindex/);
  for (const [, asset] of html.matchAll(/(?:src|href)="[^"]*?\/(_next\/static\/[^"?#]+)/g)) {
    assets.add(decodeURIComponent(asset));
  }
}
assert.ok([...assets].some((asset) => asset.endsWith(".css")), "Missing exported styles");
assert.ok([...assets].some((asset) => asset.endsWith(".js")), "Missing exported scripts");
for (const asset of assets) assert.ok(statSync(join("out", asset)).size, `Empty asset: ${asset}`);
console.log(`Verified v${version} (${revision}), ${routes.length} routes and ${assets.size} assets.`);
