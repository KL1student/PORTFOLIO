"use client";

import { useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { Project } from "@/types";

interface ArchitectureDiagramProps {
  project: Project;
}

export function ArchitectureDiagram({ project }: ArchitectureDiagramProps) {
  const reduceMotion = useReducedMotion();
  const [activeNode, setActiveNode] = useState(project.archNodes[0]?.id);
  const nodeRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const selectedNode = project.archNodes.find((node) => node.id === activeNode) ?? project.archNodes[0];
  const activeIndex = Math.max(0, project.archNodes.findIndex((node) => node.id === selectedNode?.id));

  const selectNode = (index: number, moveFocus = false) => {
    const node = project.archNodes[index];
    if (!node) return;

    setActiveNode(node.id);
    if (moveFocus) {
      nodeRefs.current[index]?.focus();
      nodeRefs.current[index]?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  };

  const handleNodeKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number;
    switch (event.key) {
      case "ArrowRight":
        nextIndex = Math.min(index + 1, project.archNodes.length - 1);
        break;
      case "ArrowLeft":
        nextIndex = Math.max(index - 1, 0);
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = project.archNodes.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    selectNode(nextIndex, true);
  };

  if (!selectedNode) return null;

  return (
    <div className="architecture-flow">
      <div className="mb-2 flex items-center justify-between gap-3">
        <p className="text-xs text-[var(--foreground-muted)]">
          Use the arrow keys or controls to explore each step.
        </p>
      </div>
      <div
        role="toolbar"
        aria-label="Architecture steps"
        aria-orientation="horizontal"
        className="architecture-node-scroller flex items-stretch gap-2 overflow-x-auto px-1 py-2 sm:gap-3"
      >
        {project.archNodes.map((node, index) => (
          <motion.div
            key={node.id}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.3, delay: reduceMotion ? 0 : index * 0.055 }}
            className="flex shrink-0 items-center gap-2 sm:gap-3"
          >
            <button
              ref={(element) => {
                nodeRefs.current[index] = element;
              }}
              type="button"
              tabIndex={activeIndex === index ? 0 : -1}
              onMouseEnter={() => setActiveNode(node.id)}
              onFocus={() => setActiveNode(node.id)}
              onClick={() => setActiveNode(node.id)}
              onKeyDown={(event) => handleNodeKeyDown(event, index)}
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
      <div className="mt-2 flex items-center justify-end gap-1">
        <button
          type="button"
          aria-label="Previous architecture step"
          disabled={activeIndex === 0}
          onClick={() => selectNode(activeIndex - 1, true)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <span className="min-w-12 text-center font-mono text-[10px] text-[var(--foreground-muted)]" aria-live="polite">
          {activeIndex + 1} / {project.archNodes.length}
        </span>
        <button
          type="button"
          aria-label="Next architecture step"
          disabled={activeIndex === project.archNodes.length - 1}
          onClick={() => selectNode(activeIndex + 1, true)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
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
