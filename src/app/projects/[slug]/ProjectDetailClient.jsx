"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { ProjectCard } from "@/components/public/ProjectCard";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { EmptyState } from "@/components/ui/EmptyState";
import { seedProjects } from "@/data/seedPortfolioData";
import { getCollection, getProjectBySlug } from "@/lib/firestore";
import { isFirebaseConfigured } from "@/lib/firebase";
import { fetchPublicGitHubProjectBySlug } from "@/lib/github";
import { publicProjects } from "@/lib/portfolio";
import { cleanPlaceholderArray, isPlaceholderValue, isWebUrl } from "@/lib/utils";

export function ProjectDetailClient({ slug }) {
  const fallbackProject = seedProjects.find((item) => item.slug === slug);
  const fallbackRelated = seedProjects
    .filter((item) => item.slug !== slug)
    .sort((a, b) => Number(a.order || 0) - Number(b.order || 0))
    .slice(0, 3);
  const [project, setProject] = useState(fallbackProject || null);
  const [related, setRelated] = useState(fallbackRelated);
  const [loading, setLoading] = useState(Boolean(slug) && !fallbackProject);
  const [error, setError] = useState("");
  const hasGithub = isWebUrl(project?.githubUrl);
  const hasLiveUrl = isWebUrl(project?.liveUrl);

  useEffect(() => {
    if (!slug) return;
    let active = true;

    async function load() {
      let failed = false;
      function unavailable() {
        failed = true;
        return null;
      }
      const item = isFirebaseConfigured ? await getProjectBySlug(slug).catch(unavailable) : null;
      if (!active) return;
      const githubItem = item || fallbackProject ? null : await fetchPublicGitHubProjectBySlug(slug).catch(unavailable);
      if (!active) return;
      const [match] = publicProjects(item ? [item] : [], fallbackProject ? [fallbackProject] : [], githubItem ? [githubItem] : []);
      setProject(match || null);
      setLoading(false);
      if (!match && failed) setError("Please check your connection and try again.");
      if (!match || !isFirebaseConfigured) return;
      const projects = await getCollection("projects", { limit: 5 }).catch(() => []);
      if (active) setRelated(publicProjects(projects, seedProjects).filter((entry) => !entry.isGitHubAuto && entry.slug !== slug).slice(0, 3));
    }
    load();
    return () => { active = false; };
  }, [slug, fallbackProject]);

  const research = project?.category === "Research";
  const sections = !project || project.isGitHubAuto ? [] : [
    [research ? "Paper title" : "Overview", project.longDescription],
    [research ? "Research question" : "Problem", project.problem],
    ["Approach", project.developmentProcess]
  ].filter(([, value]) => !isPlaceholderValue(value) && value !== project.description);
  const features = project?.isGitHubAuto ? [] : cleanPlaceholderArray(project?.features);
  const stack = cleanPlaceholderArray(project?.techStack);

  return (
    <>
      <Navbar />
      <main className="section">
        <div className="container">
          <Link href="/projects/" className="mb-10 inline-flex items-center gap-2 text-sm text-teal-200 hover:underline"><ArrowLeft size={16} /> All projects</Link>
          {loading && <p role="status">Loading project…</p>}
          {error && <EmptyState title="Could not load project" description={error} />}
          {!loading && !error && !project && <EmptyState title="Project not found" description="Go back to projects to browse other work." />}
          {project && (
            <article>
              <header className="max-w-3xl">
                <p className="section-kicker">{[project.category, project.createdYear].filter(value => !isPlaceholderValue(value)).join(" · ")}</p>
                <h1 className="display-title my-5">{project.title}</h1>
                <p className="text-lg leading-8 text-slate-300">{project.description}</p>
                <div className="flex flex-wrap gap-x-6">
                  {hasLiveUrl && <a className="work-link" href={project.liveUrl}>Live app <ExternalLink size={16} /></a>}
                  {hasGithub && <a className="work-link" href={project.githubUrl}>GitHub <Github size={16} /></a>}
                  {isWebUrl(project.sourceUrl) && <a className="work-link" href={project.sourceUrl}>{research ? "Publication on LinkedIn" : "Project source"} <ExternalLink size={16} /></a>}
                </div>
              </header>
              {isWebUrl(project.imageUrl) && <img src={project.imageUrl} alt={project.title} className="mt-8 max-h-96 rounded-lg object-contain" />}
              <div className="mt-10 grid gap-10 border-t border-white/20 pt-10 md:grid-cols-[1.75fr_1fr]">
                <div className="space-y-8">
                  {sections.map(([label, value]) => (
                    <section key={label}>
                      <h2 className="font-serif text-3xl">{label}</h2>
                      <p className="mt-3 whitespace-pre-line leading-7 text-slate-300">{value}</p>
                    </section>
                  ))}
                  {features.length > 0 && (
                    <section>
                      <h2 className="font-serif text-3xl">Features</h2>
                      <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-300 marker:text-teal-200">
                        {features.map((feature) => <li key={feature}>{feature}</li>)}
                      </ul>
                    </section>
                  )}
                </div>
                <dl className="space-y-6 leading-7 text-slate-300">
                  {!project.isGitHubAuto && !isPlaceholderValue(project.role) && <div><dt className="section-kicker mb-2">My role</dt><dd>{project.role}</dd></div>}
                  {!isPlaceholderValue(project.status) && <div><dt className="section-kicker mb-2">Status</dt><dd>{project.status}</dd></div>}
                  {stack.length > 0 && <div><dt className="section-kicker mb-2">Technologies</dt><dd>{stack.join(" · ")}</dd></div>}
                </dl>
              </div>
            </article>
          )}
          {related.length > 0 && (
            <section className="mt-16">
              <h2 className="display-title mb-6">More projects</h2>
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => <ProjectCard key={item.slug} project={item} />)}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
