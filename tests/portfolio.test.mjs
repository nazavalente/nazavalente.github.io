import assert from "node:assert/strict";
import test from "node:test";
import { isAdminUser } from "../src/lib/auth.js";
import { seedAchievements, seedCertificates, seedProjects } from "../src/data/seedPortfolioData.js";
import { mapGitHubRepoToProject, fetchPublicGitHubProjects, fetchPublicGitHubRepositories } from "../src/lib/github.js";
import { publicProjects, publicRepositories } from "../src/lib/portfolio.js";
import { projectHref, staticProjectSlugs } from "../src/lib/routes.js";
import { cleanPlaceholderArray, isWebUrl, sortByOrder } from "../src/lib/utils.js";

test("only a boolean admin claim grants dashboard access", async () => {
  assert.equal(await isAdminUser(null), false);
  for (const admin of [undefined, false, "false", "true", 1, true]) {
    const user = { getIdTokenResult: async () => ({ claims: { admin } }) };
    assert.equal(await isAdminUser(user), admin === true);
  }
});

test("negative, zero, fractional, string and missing ranks sort consistently", () => {
  const input = [undefined, "3", "  ", 0, -1, -0.5, "2", "invalid"].map((order) => ({ order }));
  assert.deepEqual(sortByOrder(input).map((row) => row.order), [-1, -0.5, 0, "2", "3", undefined, "  ", "invalid"]);
  assert.equal(input[0].order, undefined);
  assert.deepEqual(publicProjects([], seedProjects).slice(0, 3).map((p) => p.title), ["Mutual fund NAV forecasting", "RTPO Combustível", "TFOMAX"]);
});

test("published project descriptions and credentials have usable references", () => {
  const research = seedProjects.find((project) => project.category === "Research");
  assert.ok(isWebUrl(research.sourceUrl));
  assert.match(research.longDescription, /TFT and GRU/);
  for (const project of seedProjects) {
    assert.doesNotMatch(JSON.stringify(project), /Detected from public|will be added|TODO|[A-Z]:\\\\/i);
  }
  assert.ok(seedAchievements.every((entry) => isWebUrl(entry.proofUrl)));
  assert.ok(seedCertificates.every((entry) => isWebUrl(entry.certificateUrl)));
});

test("curated projects take precedence over automatic copies by URL or slug", () => {
  const seed = { slug: "demo", githubUrl: "https://github.com/user/demo" };
  const automatic = { slug: "other", githubUrl: seed.githubUrl.toUpperCase() + "/", isGitHubAuto: true };
  const manual = { ...seed, isFeatured: false, title: "Updated" };
  assert.deepEqual(publicProjects([automatic], [seed], [{ slug: "demo" }]), [seed]);
  assert.deepEqual(publicProjects([manual, automatic], [seed]), [manual]);
  assert.deepEqual(publicProjects([{ slug: "" }], []), []);
});

test("the profile README stays out of public results without hiding the Pages repo", () => {
  const profile = { slug: "nazavalente", githubUrl: "https://github.com/nazavalente/nazavalente/" };
  const site = { slug: "site", githubUrl: "https://github.com/nazavalente/nazavalente.github.io" };
  assert.deepEqual(publicProjects([profile, site], []), [site]);
  assert.deepEqual(publicRepositories([profile, site], [], []), [site]);
});

test("every seed has a unique static path and dynamic slugs are URL-encoded", () => {
  assert.equal(new Set(staticProjectSlugs).size, seedProjects.length);
  assert.ok(!staticProjectSlugs.includes("view"));
  for (const slug of staticProjectSlugs) assert.equal(projectHref(slug), `/projects/${slug}/`);
  assert.equal(projectHref("finance-tracker-app"), "/projects/view/?slug=finance-tracker-app");
  assert.equal(projectHref("a & b#"), "/projects/view/?slug=a%20%26%20b%23");
  assert.equal(projectHref(null), "/projects/");
});

test("old comma-separated lists and placeholder data are safe to render", () => {
  assert.deepEqual(cleanPlaceholderArray("React, TODO, Node.js"), ["React", "Node.js"]);
  assert.deepEqual(cleanPlaceholderArray(null), []);
  assert.deepEqual(cleanPlaceholderArray(["React", "", "Next.js"]), ["React", "Next.js"]);
});

test("only valid web links are accepted for public project links", () => {
  for (const url of ["", "https://", "http://bad host", "javascript:void(0)", "//example.org", null]) {
    assert.equal(isWebUrl(url), false);
  }
  assert.equal(isWebUrl("https://example.org/demo?test=1"), true);
  assert.equal(mapGitHubRepoToProject({ name: "app", homepage: "https://" }).liveUrl, "");
});

test("concurrent project and repository sync share one GitHub request", async (t) => {
  const request = t.mock.method(globalThis, "fetch", async () => Response.json([
    { name: "nazavalente" }, { name: "fork", fork: true }, { name: "My_App", language: "JavaScript" }
  ]));
  const [projects, repos] = await Promise.all([fetchPublicGitHubProjects(), fetchPublicGitHubRepositories()]);
  assert.equal(request.mock.callCount(), 1);
  assert.deepEqual(projects.map((project) => project.slug), ["my-app"]);
  assert.deepEqual(repos.map((repo) => repo.name), ["My_App"]);
});
