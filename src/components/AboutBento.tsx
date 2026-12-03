const skillGroups = [
  {
    category: "Languages",
    skills: ["Python", "JavaScript (ES6+)", "Java", "SQL", "C", "PHP"]
  },
  {
    category: "Web development",
    skills: ["React", "Vite", "Node.js", "Express.js", "REST APIs", "JWT", "SSE", "HTML5", "CSS3"]
  },
  {
    category: "Machine learning",
    skills: ["PyTorch", "Hugging Face Transformers", "XLM-RoBERTa", "XGBoost", "OpenCV", "TensorFlow", "Keras", "NLP", "Computer Vision", "Google Gemini API", "Prompt Engineering"]
  },
  {
    category: "Databases",
    skills: ["MySQL", "MongoDB", "Supabase", "Relational database design"]
  },
  {
    category: "Tools",
    skills: ["Git", "GitHub", "Docker (Basic)", "AWS (Basic)", "Streamlit", "Tkinter"]
  }
];

export function AboutBento() {
  return (
    <section id="about" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-9 max-w-2xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
            Skills
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
            Tools I work with
          </h2>
        </header>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <article
              key={group.category}
              className="apple-card relative overflow-hidden p-5 sm:p-6"
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--surface-muted)] font-mono text-xs font-semibold text-[var(--accent)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-base font-semibold text-[var(--foreground)]">
                  {group.category}
                </h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)]/65 px-3 py-1.5 text-xs font-medium leading-4 text-[var(--foreground-secondary)] transition-colors hover:border-[var(--border-active)] hover:text-[var(--foreground)]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
