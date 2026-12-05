"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

const milestones = [
  {
    period: "2020",
    category: "Education",
    title: "SSLC",
    organization: "Chattanchal Higher Secondary School",
    details: "Completed secondary school.",
  },
  {
    period: "2022",
    category: "Education",
    title: "Higher Secondary (+2)",
    organization: "Chattanchal Higher Secondary School",
    details: "Completed higher secondary education.",
  },
  {
    period: "2022–2026",
    category: "Education",
    title: "B.Tech in Computer Science and Engineering",
    organization: "LBS College of Engineering, Kasaragod",
    details: "Graduated with a CGPA of 7.69/10.",
  },
  {
    period: "2023–2024",
    category: "Project",
    title: "Inventory Management System",
    organization: "PHP · MySQL",
    details: "Built inventory workflows for products, purchases, sales, and suppliers.",
    href: "/project/inventory",
  },
  {
    period: "2024–2025",
    category: "Project",
    title: "CoinVision",
    organization: "Python · TensorFlow/Keras · OpenCV",
    details: "Indian coin detection and counting with 95.44% test accuracy.",
    href: "/project/coinvision",
  },
  {
    period: "2025–2026",
    category: "Project",
    title: "MindMate",
    organization: "React · Node.js · Supabase · Gemini",
    details: "Multilingual mental-health support project; paper accepted at ICACA 2026.",
    href: "/project/mindmate",
  },
  {
    period: "Nov 2025–Feb 2026",
    category: "Experience",
    title: "Infosys Springboard: Oil Spill Detection",
    organization: "Infosys Springboard",
    details: "SAR image segmentation project: 71% IoU and 83% Dice on the test set.",
    href: "/project/infosys",
  },
];

export function JourneyTimeline() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="journey"
      aria-labelledby="journey-title"
      className="py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-10 max-w-3xl">
          <p className="mb-2 text-xs font-mono font-semibold uppercase tracking-wider text-[var(--accent)]">
            Education · Projects · Experience
          </p>
          <h2
            id="journey-title"
            className="text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl"
          >
            My journey so far
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--foreground-secondary)] sm:text-base">
            A chronological view of my education and the projects I built along the way.
          </p>
        </header>

        <ol
          aria-label="Education, projects, and experience timeline"
          className="relative space-y-4 pl-7 before:absolute before:bottom-5 before:left-2 before:top-3 before:w-px before:bg-[var(--border-active)] before:content-[''] sm:space-y-5 sm:pl-8"
        >
          {milestones.map((milestone, index) => (
            <motion.li
              key={`${milestone.period}-${milestone.title}`}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: reduceMotion ? 0 : 0.38,
                delay: reduceMotion ? 0 : Math.min(index * 0.04, 0.2),
                ease: "easeOut",
              }}
              className="relative"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[1.55rem] top-5 h-3 w-3 rounded-full border-2 border-[var(--accent)] bg-[var(--background)] sm:-left-[1.8rem]"
              />
              <article className="apple-card p-5 sm:p-6">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                    {milestone.period}
                  </span>
                  <span className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)]/65 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--foreground-muted)]">
                    {milestone.category}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-[var(--foreground)] sm:text-xl">
                  {milestone.href ? (
                    <Link
                      href={milestone.href}
                      className="transition-colors hover:text-[var(--accent)]"
                    >
                      {milestone.title}
                    </Link>
                  ) : (
                    milestone.title
                  )}
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--foreground-secondary)]">
                  {milestone.organization}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--foreground-muted)]">
                  {milestone.details}
                </p>
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
