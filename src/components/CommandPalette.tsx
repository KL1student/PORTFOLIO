"use client";

import { useState, useEffect, useRef, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import { Search, Command, ArrowRight, FolderGit2, GraduationCap, Trophy, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { projectsData } from "@/data/projects";

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const projectItems = Object.values(projectsData).map((project) => ({
    type: "Project",
    title: project.title,
    sub: project.caseStudy.techStack.flatMap((group) => group.tools).slice(0, 4).join(" · "),
    action: () => router.push(`/project/${project.id}`),
    icon: FolderGit2
  }));

  const items = [
    ...projectItems,
    {
      type: "Navigation",
      title: "Jump to About & Skills",
      sub: "Profile and technical skills",
      action: () => scrollToSection("about"),
      icon: Command
    },
    {
      type: "Navigation",
      title: "Jump to Experience",
      sub: "Internship and project experience",
      action: () => scrollToSection("experience"),
      icon: Command
    },
    {
      type: "Navigation",
      title: "Jump to Academics & Coursework",
      sub: "B.Tech in Computer Science and Engineering",
      action: () => scrollToSection("academics"),
      icon: GraduationCap
    },
    {
      type: "Navigation",
      title: "Jump to Education & Project Timeline",
      sub: "Schools, degree, projects, and internship",
      action: () => scrollToSection("journey"),
      icon: GraduationCap
    },
    {
      type: "Navigation",
      title: "Jump to Achievements & Milestones",
      sub: "Certifications and event leadership",
      action: () => scrollToSection("achievements"),
      icon: Trophy
    },
    {
      type: "Navigation",
      title: "Jump to Contact Form",
      sub: "Direct message dispatch & quick templates",
      action: () => scrollToSection("contact"),
      icon: Mail
    },
    {
      type: "External",
      title: "GitHub Profile (@KL1student)",
      sub: "Explore all open source repositories",
      action: () => window.open("https://github.com/KL1student", "_blank"),
      icon: GithubIcon
    },
    {
      type: "External",
      title: "LinkedIn Profile",
      sub: "Connect professionally on LinkedIn",
      action: () => window.open("https://linkedin.com/in/shivanandh-v-60525a275", "_blank"),
      icon: LinkedinIcon
    }
  ];

  const scrollToSection = (id: string) => {
    if (window.location.pathname !== "/") {
      router.push(`/#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const filteredItems = items.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.sub.toLowerCase().includes(query.toLowerCase()) ||
      item.type.toLowerCase().includes(query.toLowerCase())
  );

  const closePalette = () => {
    setQuery("");
    setIsOpen(false);
  };

  // Global Shortcut Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSelectedIndex(0);
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape" && isOpen) {
        closePalette();
      }
    };

    const handleCustomOpen = () => {
      setSelectedIndex(0);
      setIsOpen(true);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("toggle-command-palette", handleCustomOpen);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("toggle-command-palette", handleCustomOpen);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  // Keyboard navigation within results
  const handleItemNavigation = (e: ReactKeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filteredItems.length || 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % (filteredItems.length || 1));
    } else if (e.key === "Enter" && filteredItems[selectedIndex]) {
      e.preventDefault();
      filteredItems[selectedIndex].action();
      closePalette();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="command-palette-overlay fixed inset-0 z-50 flex items-start justify-center px-4 pt-20">
      {/* Backdrop click to close */}
      <div className="command-palette-scrim fixed inset-0" onClick={closePalette} />

      {/* Modal Dialog */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search projects and site navigation"
        className="command-palette-panel relative z-10 w-full max-w-xl overflow-hidden rounded-2xl"
      >
        {/* Search Header */}
        <div className="flex items-center border-b border-[var(--border-glass)] px-4 py-3.5">
          <Search className="mr-3 h-4 w-4 shrink-0 text-[var(--accent)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleItemNavigation}
            placeholder="Type a command, project, or section..."
            className="flex-1 bg-transparent text-sm font-medium text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:outline-none"
          />
          <kbd className="rounded border border-[var(--border-glass)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-tertiary)]">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filteredItems.length === 0 ? (
            <div className="py-8 text-center text-xs text-[var(--text-tertiary)]">
              No matching commands or projects found for &quot;{query}&quot;.
            </div>
          ) : (
            filteredItems.map((item, index) => {
              const Icon = item.icon;
              const isSelected = index === selectedIndex;
              return (
                <button
                  key={item.title}
                  onClick={() => {
                    item.action();
                    closePalette();
                  }}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={`command-palette-result w-full rounded-xl p-3 flex items-center justify-between text-left transition-colors ${
                    isSelected
                      ? "is-selected"
                      : "text-[var(--text-secondary)]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`command-palette-result-icon flex h-8 w-8 items-center justify-center rounded-lg ${
                        isSelected ? "is-selected" : ""
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-[var(--text-primary)] flex items-center gap-2">
                        <span>{item.title}</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-[var(--bg-surface)] text-[var(--text-tertiary)]">
                          {item.type}
                        </span>
                      </div>
                      <div className="text-[11px] text-[var(--text-tertiary)] mt-0.5 font-normal">
                        {item.sub}
                      </div>
                    </div>
                  </div>

                  <ArrowRight
                    className={`h-3.5 w-3.5 transition-transform ${
                      isSelected ? "translate-x-0.5 text-[var(--accent)]" : "text-[var(--text-tertiary)]"
                    }`}
                  />
                </button>
              );
            })
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2 bg-[var(--bg-surface)] border-t border-[var(--border-glass)] flex items-center justify-between text-[11px] font-mono text-[var(--text-tertiary)]">
          <span>Use ↑ ↓ to navigate</span>
          <span>Press Enter to select</span>
        </div>
      </div>
    </div>
  );
}
