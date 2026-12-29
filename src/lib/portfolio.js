import { isProfileRepository } from "./github.js";
import { portfolioIdentityKey, sortByOrder, uniqueByPortfolioIdentity } from "./utils.js";

// A project has both a public route and (optionally) a GitHub URL. Either
// can identify an older imported copy. Never apply this to admin deletions.
export function publicProjects(stored, seeds, github = []) {
  const slugs = new Set();
  const identities = new Set();
  const candidates = [
    ...stored.filter((project) => !project.isGitHubAuto),
    ...seeds,
    ...stored.filter((project) => project.isGitHubAuto),
    ...github
  ];
  const projects = candidates.filter((project) => {
    if (!project.slug || isProfileRepository(project)) return false;
    const slug = project.slug.trim().toLowerCase();
    const identity = portfolioIdentityKey(project).replace(/\/+$/, "");
    if (!slug || slugs.has(slug) || identities.has(identity)) return false;
    slugs.add(slug);
    identities.add(identity);
    return true;
  });
  return sortByOrder(projects);
}

export function publicRepositories(stored, seeds, github) {
  const visible = stored.filter((repo) => !isProfileRepository(repo));
  return sortByOrder(uniqueByPortfolioIdentity([...(visible.length ? visible : seeds), ...github]));
}
