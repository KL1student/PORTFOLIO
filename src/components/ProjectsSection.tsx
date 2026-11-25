import Link from "next/link";
import { ArrowUpRight, ExternalLink, FolderGit2 } from "lucide-react";
import { GithubIcon } from "./Icons";
import { ImpactMetrics } from "./ImpactMetrics";
import { projectsData } from "@/data/projects";

export function ProjectsSection() {
  const projects = Object.values(projectsData);

  return (
    <section id="projects" className="py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-12 max-w-3xl">
          <div className="mb-2 flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[var(--accent)]">
            <FolderGit2 className="h-4 w-4" aria-hidden="true" />
            <span>Projects</span>
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">Selected work</h2>
        </header>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.id}
              className={`project-preview-card apple-card group relative flex min-w-0 flex-col overflow-hidden p-5 sm:p-6 ${project.featured ? "md:col-span-2" : ""}`}
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
                  {project.badge}
                </p>
                {project.featured && (
                  <span className="shrink-0 rounded-full border border-[var(--border-active)] bg-[var(--surface-muted)]/75 px-2.5 py-1 text-[10px] font-medium text-[var(--foreground-secondary)]">
                    Featured
                  </span>
                )}
              </div>
              <h3 className="max-w-2xl text-xl font-semibold leading-snug tracking-tight text-[var(--foreground)] transition-colors group-hover:text-[var(--accent)] sm:text-2xl">
                {project.title}
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--foreground-secondary)]">
                {project.tagline}
              </p>

              <ImpactMetrics project={project} compact />

              <div className="mt-5">
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--foreground-muted)]">Built with</p>
                <ul className="flex flex-wrap gap-1.5">
                  {project.caseStudy.techStack.flatMap((group) => group.tools).slice(0, 7).map((technology) => (
                    <li
                      key={technology}
                      className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)]/65 px-2.5 py-1 text-[11px] leading-4 text-[var(--foreground-secondary)]"
                    >
                      {technology}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[var(--border)] pt-4">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-[var(--foreground)] transition-colors hover:text-[var(--accent)] active:scale-[0.98]"
                >
                  <GithubIcon className="h-4 w-4" aria-hidden="true" />
                  <span>Repository</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <Link
                  href={`/project/${project.id}`}
                  className="ml-auto inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-[var(--accent)] transition-colors hover:underline active:scale-[0.98]"
                >
                  <span>Overview</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}