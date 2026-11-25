"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { ArrowRight, Bot } from "lucide-react";
import { projectsData } from "@/data/projects";
import type { LiquidChatHUDProps } from "./LiquidChatHUD";

const ChatPanel = dynamic<LiquidChatHUDProps>(
  () => import("./LiquidChatHUD").then((module) => module.LiquidChatHUD),
  {
    ssr: false,
    loading: () => (
      <div
        role="status"
        className="fixed bottom-4 right-4 z-50 w-[calc(100vw-2rem)] rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 text-sm text-[var(--foreground-secondary)] shadow-2xl sm:bottom-6 sm:right-6 sm:w-[390px]"
      >
        Loading portfolio guide…
      </div>
    )
  }
);

export function ChatAssistantLauncher() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const activeProject = Object.values(projectsData).find(
    (project) => pathname === `/project/${project.id}`
  );
  const isProjectPage = pathname.startsWith("/project/");
  const cta = isProjectPage ? "Open project guide" : "Open portfolio guide";

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setHasOpened(true);
          setIsOpen(true);
        }}
        aria-label={cta}
        className={`fixed bottom-5 right-4 z-50 inline-flex max-w-[calc(100vw-2rem)] items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-left text-xs font-semibold text-[var(--foreground)] shadow-lg transition-transform hover:-translate-y-0.5 active:scale-[0.98] sm:bottom-6 sm:right-6 ${isProjectPage ? "h-12 w-12 justify-center p-0" : ""} ${isOpen ? "hidden" : ""}`}
      >
        <Bot className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
        <span className={isProjectPage ? "sr-only" : "truncate"}>{cta}</span>
        {!isProjectPage && <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--foreground-muted)]" aria-hidden="true" />}
      </button>
      {hasOpened && <ChatPanel isOpen={isOpen} onClose={() => setIsOpen(false)} />}
    </>
  );
}
