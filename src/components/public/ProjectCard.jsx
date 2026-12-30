import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import { projectHref } from "@/lib/routes";
import { cleanPlaceholderArray, cleanPlaceholderText, isWebUrl } from "@/lib/utils";

export function ProjectCard({ project }) {
  return (
    <article className="work-card">
      {isWebUrl(project.imageUrl) && <img src={project.imageUrl} alt="" loading="lazy" />}
      <div className="work-meta"><span>{project.category}</span><span>{cleanPlaceholderText(project.createdYear)}</span></div>
      <h3><Link href={projectHref(project.slug)}>{project.title}</Link></h3>
      <p>{project.description}</p>
      <ul aria-label="Technologies">{cleanPlaceholderArray(project.techStack).slice(0, 4).map((tech) => <li key={tech}>{tech}</li>)}</ul>
      <footer>
        <Link href={projectHref(project.slug)} aria-label={`View details for ${project.title}`}>View details <ArrowUpRight size={15} /></Link>
        {isWebUrl(project.githubUrl) && <a href={project.githubUrl} aria-label={`GitHub repository for ${project.title}`}><Github size={17} /></a>}
        {!isWebUrl(project.githubUrl) && isWebUrl(project.liveUrl) && <a href={project.liveUrl}>Live app <ArrowUpRight size={14} /></a>}
      </footer>
    </article>
  );
}
