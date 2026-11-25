"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/types";

interface ArchitectureDiagramProps {
  project: Project;
}

export function ArchitectureDiagram({ project }: ArchitectureDiagramProps) {
  const reduceMotion = useReducedMotion();
  const [activeNode, setActiveNode] = useState(project.archNodes[0]?.id);
  const selectedNode = project.archNodes.find((node) => node.id === activeNode) ?? project.archNodes[0];

  if (!selectedNode) return null;

  return (
    <div className="architecture-flow">
      <div className="flex items-stretch gap-2 overflow-x-auto px-1 py-2 no-scrollbar sm:gap-3">
        {project.archNodes.map((node, index) => (
          <motion.div
            key={node.id}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.3, delay: reduceMotion ? 0 : index * 0.055 }}
            className="flex shrink-0 items-center gap-2 sm:gap-3"
          >
            <button
              type="button"
              onMouseEnter={() => setActiveNode(node.id)}
              onFocus={() => setActiveNode(node.id)}
              onClick={() => setActiveNode(node.id)}
              aria-pressed={activeNode === node.id}
              aria-label={`Explain ${node.label}`}
              data-tone={index % 6}
              className={`architecture-node group relative min-w-[118px] overflow-hidden rounded-xl border px-3 py-3 text-left transition-[border-color,background-color,transform,box-shadow] duration-200 sm:min-w-[138px] ${
                activeNode === node.id
                  ? "is-active border-[var(--node-accent)] bg-[var(--node-wash)] -translate-y-0.5 shadow-md"
                  : "border-[var(--border)] bg-[var(--surface)] hover:-translate-y-0.5 hover:shadow-sm"
              }`}
            >
              <span
                className={`mb-3 block h-1 rounded-full bg-[var(--node-accent)] transition-[width] duration-200 ${
                  activeNode === node.id ? "w-full" : "w-8 group-hover:w-12"
                }`}
                aria-hidden="true"
              />
              <span className="block max-w-[190px] whitespace-normal text-[10px] font-mono leading-snug text-[var(--node-accent)] sm:text-[11px]">{node.tech}</span>
              <span className="mt-1 block text-[11px] font-semibold text-[var(--text-primary)]">
                {node.label}
              </span>
              <span className="absolute right-2 top-2 font-mono text-[9px] text-[var(--foreground-muted)]">
                {String(index + 1).padStart(2, "0")}
              </span>
            </button>
            {index < project.archNodes.length - 1 && (
              <ArrowRight className={`h-4 w-4 shrink-0 transition-colors duration-200 ${activeNode === node.id ? "text-[var(--node-accent)]" : "text-[var(--border-active)]"}`} aria-hidden="true" />
            )}
          </motion.div>
        ))}
      </div>

      <motion.div
        key={selectedNode.id}
        initial={reduceMotion ? false : { opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.22 }}
        aria-live="polite"
        className="mt-4 rounded-xl border border-[var(--node-border)] bg-[var(--node-wash)] px-4 py-3 sm:px-5 sm:py-4"
        data-tone={project.archNodes.findIndex((node) => node.id === selectedNode.id) % 6}
      >
        <p className="text-sm leading-relaxed text-[var(--foreground-secondary)]">
          <span className="font-semibold text-[var(--node-accent)]">{selectedNode.label}</span>
          <span aria-hidden="true"> — </span>
          {selectedNode.rationale}
        </p>
      </motion.div>
    </div>
  );
}
