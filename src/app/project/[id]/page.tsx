import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { projectsData } from "@/data/projects";
import { GithubIcon } from "@/components/Icons";
import { ImpactMetrics } from "@/components/ImpactMetrics";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { ProjectChallenges } from "@/components/ProjectChallenges";
import { ProjectPageTransition } from "@/components/ProjectPageTransition";
import { Footer } from "@/components/Footer";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return Object.keys(projectsData).map((id) => ({ id }));
}

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = projectsData[id];
  if (!project) return {};

  return {
    title: `${project.title} | Shivanandh V`,
    description: project.tagline,
    alternates: { canonical: `/project/${project.id}` },
    openGraph: {
      type: "article",
      url: `/project/${project.id}`,
      title: project.title,
      description: project.tagline,
      images: [{
        url: "/portfolio-preview.png",
        width: 1200,
        height: 630,
        alt: `${project.title} — Shivanandh V portfolio`
      }]
    }
  };
}

function SectionHeading({ number, title, id }: { number: string; title: string; id?: string }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="font-mono text-xs font-semibold text-[var(--accent)]">{number}</span>
      <h2 id={id} className="text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">
        {title}
      </h2>
    </div>
  );
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = projectsData[id];

  if (!project) {
    notFound();
  }

  const projectKeys = Object.keys(projectsData);
  const currentIndex = projectKeys.indexOf(id);
  const nextProject = projectsData[projectKeys[(currentIndex + 1) % projectKeys.length]];
  const prevProject = projectsData[projectKeys[(currentIndex - 1 + projectKeys.length) % projectKeys.length]];

  return (
    <div className="flex min-h-screen flex-col justify-between pb-12 pt-28">
      <ProjectPageTransition routeKey={project.id}>
        <Link
          href="/#projects"
          className="mb-7 inline-flex min-h-10 items-center gap-2 text-sm font-medium text-[var(--foreground-secondary)] transition-colors hover:text-[var(--accent)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All projects
        </Link>

        <header className="project-hero relative mb-8 overflow-hidden rounded-[1.5rem] border border-[var(--border)] p-6 sm:rounded-[2rem] sm:p-10 lg:p-12">
          <div className="project-hero-orbit pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full border border-[var(--border-active)] sm:-right-8 sm:h-96 sm:w-96" aria-hidden="true" />
          <div className="relative max-w-4xl">
            <p className="mb-4 inline-flex rounded-full border border-[var(--border-active)] bg-[var(--surface)]/75 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)] sm:text-xs">
              {project.badge}
            </p>
            <h1 className="max-w-4xl break-words text-[clamp(2rem,5vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.04em] text-[var(--foreground)]">
              {project.title}
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-[var(--foreground-secondary)] sm:text-lg">
              {project.tagline}
            </p>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-foreground)] transition-transform hover:-translate-y-0.5"
            >
              <GithubIcon className="h-4 w-4" aria-hidden="true" />
              {project.githubLabel}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </header>

        <section id="metrics" aria-label="Project details" className="mb-12">
          <ImpactMetrics project={project} />
        </section>

        <div className="space-y-12 sm:space-y-16">
          <section id="overview" aria-labelledby="overview-title" className="scroll-mt-24">
            <SectionHeading id="overview-title" number="01" title="Overview" />
            <div className="grid gap-4 md:grid-cols-2">
              <article className="apple-card p-5 sm:p-7">
                <h3 className="mb-3 text-lg font-semibold text-[var(--foreground)]">
                  The project
                </h3>
                <p className="leading-relaxed text-[var(--foreground-secondary)]">
                  {project.caseStudy.overview}
                </p>
              </article>
              <article className="apple-card p-5 sm:p-7">
                <h3 className="mb-3 text-lg font-semibold text-[var(--foreground)]">
                  The problem
                </h3>
                <p className="leading-relaxed text-[var(--foreground-secondary)]">
                  {project.caseStudy.problem}
                </p>
              </article>
              <article className="project-contribution-card md:col-span-2 rounded-2xl border border-[var(--border-active)] p-5 sm:p-7">
                <h3 className="mb-3 text-lg font-semibold text-[var(--foreground)]">
                  My contribution
                </h3>
                <p className="max-w-4xl leading-relaxed text-[var(--foreground-secondary)]">
                  {project.caseStudy.contribution}
                </p>
              </article>
            </div>
          </section>

          <section id="implementation" aria-labelledby="implementation-title" className="scroll-mt-24">
            <SectionHeading id="implementation-title" number="02" title="How it works" />
            <dl className="grid gap-3 sm:grid-cols-2">
              {project.caseStudy.implementation.map((item, index) => (
                <div
                  key={item.area}
                  className="apple-card flex gap-4 p-5 sm:p-6"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--surface-muted)] font-mono text-xs font-semibold text-[var(--accent)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <dt className="mb-2 font-semibold text-[var(--foreground)]">{item.area}</dt>
                    <dd className="text-sm leading-relaxed text-[var(--foreground-secondary)]">
                      {item.details}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </section>

          <section id="features" aria-labelledby="features-title" className="grid scroll-mt-24 gap-5 lg:grid-cols-2">
            <div className="apple-card p-5 sm:p-7">
              <SectionHeading id="features-title" number="03" title="Features" />
              <ul className="space-y-3">
                {project.caseStudy.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm leading-relaxed text-[var(--foreground-secondary)]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div id="challenges" className="scroll-mt-24">
              <SectionHeading number="04" title="Challenges" />
              <ProjectChallenges project={project} />
            </div>
          </section>

          <section id="constraints" aria-labelledby="constraints-title" className="scroll-mt-24">
            <SectionHeading id="constraints-title" number="05" title="Scope & constraints" />
            <ul className="grid gap-3 sm:grid-cols-2">
              {project.caseStudy.constraints.map((constraint) => (
                <li
                  key={constraint}
                  className="apple-card flex items-start gap-3 p-5 text-sm leading-relaxed text-[var(--foreground-secondary)]"
                >
                  <span aria-hidden="true" className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--surface-muted)] font-mono text-xs font-semibold text-[var(--accent)]">
                    !
                  </span>
                  {constraint}
                </li>
              ))}
            </ul>
          </section>

          <section id="architecture" aria-labelledby="architecture-title" className="scroll-mt-24">
            <SectionHeading id="architecture-title" number="06" title="Architecture" />
            <div className="apple-card p-4 sm:p-6">
              <p className="mb-5 max-w-4xl leading-relaxed text-[var(--foreground-secondary)]">
                {project.archDesc}
              </p>
              <ArchitectureDiagram project={project} />
            </div>
          </section>

          <section id="technology-stack" aria-labelledby="technology-title" className="scroll-mt-24">
            <SectionHeading id="technology-title" number="07" title="Technology" />
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {project.caseStudy.techStack.map((group) => (
                <article key={group.category} className="apple-card p-5">
                  <h3 className="mb-4 text-sm font-semibold text-[var(--foreground)]">{group.category}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.tools.map((tool) => (
                      <li
                        key={tool}
                        className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)]/65 px-3 py-1.5 text-xs leading-4 text-[var(--foreground-secondary)]"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        </div>

        <nav aria-label="Other projects" className="mt-14 grid gap-3 border-t border-[var(--border)] pt-6 sm:grid-cols-2">
          <Link
            href={`/project/${prevProject.id}`}
            className="apple-card group flex min-h-24 items-center gap-4 p-5"
          >
            <ChevronLeft className="h-5 w-5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
            <span className="min-w-0">
              <span className="block text-xs text-[var(--foreground-muted)]">Previous project</span>
              <span className="mt-1 block break-words font-semibold text-[var(--foreground)] transition-colors group-hover:text-[var(--accent)]">
                {prevProject.title}
              </span>
            </span>
          </Link>
          <Link
            href={`/project/${nextProject.id}`}
            className="apple-card group flex min-h-24 items-center justify-end gap-4 p-5 text-right"
          >
            <span className="min-w-0">
              <span className="block text-xs text-[var(--foreground-muted)]">Next project</span>
              <span className="mt-1 block break-words font-semibold text-[var(--foreground)] transition-colors group-hover:text-[var(--accent)]">
                {nextProject.title}
              </span>
            </span>
            <ChevronRight className="h-5 w-5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
          </Link>
        </nav>
      </ProjectPageTransition>

      <Footer />
    </div>
  );
}
