"use client";

import { useCollection } from "@/hooks/useCollection";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Loading } from "@/components/ui/Loading";
import { EmptyState } from "@/components/ui/EmptyState";
import { seedProjects } from "@/data/seedPortfolioData";
import { publicProjects } from "@/lib/portfolio";
import { ProjectCard } from "./ProjectCard";

export function FeaturedProjects() {
  const { items, loading, error } = useCollection("projects", { dedupe: false });
  const [page, setPage] = useState(0);
  const featured = publicProjects(items, seedProjects)
    .filter((project) => !project.isGitHubAuto && project.isFeatured);
  const lastPage = Math.max(0, Math.ceil(featured.length / 3) - 1);
  const current = Math.min(page, lastPage);
  const start = current * 3;
  const visibleProjects = featured.slice(start, start + 3);
  if (!loading && !error && !visibleProjects.length) return null;

  return (
    <section className="section">
      <div className="container">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <h2 className="display-title">Selected projects</h2>
          {lastPage > 0 && (
            <div className="project-pager">
              <span aria-live="polite">{start + 1}–{start + visibleProjects.length} of {featured.length}</span>
              <button aria-label="Previous projects" disabled={current === 0} onClick={() => setPage(current - 1)}><ArrowLeft size={18} /></button>
              <button aria-label="Next projects" disabled={current === lastPage} onClick={() => setPage(current + 1)}><ArrowRight size={18} /></button>
            </div>
          )}
        </div>
        {loading && !visibleProjects.length && <Loading />}
        {error && visibleProjects.length === 0 && <EmptyState title="Could not load projects" description={error} />}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => <ProjectCard key={project.id || project.slug} project={project} />)}
        </div>
        <Link className="work-link" href="/projects/">Browse all projects →</Link>
      </div>
    </section>
  );
}
