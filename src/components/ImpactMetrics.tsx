import type { Project } from "@/types";

interface ImpactMetricsProps {
  project: Project;
  compact?: boolean;
}

export function ImpactMetrics({ project, compact = false }: ImpactMetricsProps) {
  return (
    <dl className={compact
      ? "mt-5 grid grid-cols-3 gap-2 border-y border-[var(--border)] py-3"
      : "grid gap-3 sm:grid-cols-3"}>
      {project.metrics.map((metric, index) => (
        <div
          key={metric.label}
          className={compact
            ? "min-w-0 px-2 first:pl-0 last:pr-0"
            : "min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm sm:p-5"}
        >
          <dt className={compact
            ? "mt-1 text-[11px] leading-snug text-[var(--foreground-muted)]"
            : "mb-2 text-xs leading-relaxed text-[var(--foreground-muted)]"}>
            {metric.label}
          </dt>
          <dd className={compact
            ? "break-words text-sm font-semibold leading-snug text-[var(--foreground)]"
            : `break-words text-base font-semibold leading-snug text-[var(--foreground)] sm:text-lg ${index === 0 ? "text-[var(--accent)]" : ""}`}>
            {metric.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
