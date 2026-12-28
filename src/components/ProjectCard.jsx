import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

function scrollToTopInstant() {
  const html = document.documentElement;
  const prevBehavior = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";
  window.scrollTo(0, 0);
  html.scrollTop = 0;
  document.body.scrollTop = 0;
  requestAnimationFrame(() => {
    html.style.scrollBehavior = prevBehavior;
  });
}

export default function ProjectCard({ project, index = 0, hideImage = false }) {
  const { lang } = useApp();

  const title =
    project?.title?.[lang] ??
    (lang === "ar" ? project?.titleAr : project?.titleEn) ??
    "";

  const summary =
    project?.shortDesc?.[lang] ??
    (lang === "ar" ? project?.summaryAr : project?.summaryEn) ??
    "";

  const stack = project?.tech ?? project?.stack ?? [];
  const image = project?.image || project?.coverImage || "";
  const isExternalLive =
    typeof project?.liveUrl === "string" && project.liveUrl.startsWith("http");

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mx", `${x}px`);
    e.currentTarget.style.setProperty("--my", `${y}px`);
  };

  return (
    <article
      onMouseMove={handleMouseMove}
      className="card-3d skill-spotlight-card group relative flex flex-col justify-between rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)]/80 overflow-hidden transition-all duration-300 hover:border-[var(--accent-rose)]/55"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(280px circle at var(--mx, 50%) var(--my, 50%), var(--accent-rose-soft), transparent 72%)",
        }}
      />

      <div>
        {!hideImage && image && (
          <div className="relative h-48 w-full overflow-hidden border-b border-[var(--border-color)] bg-[var(--bg-secondary)]">
            <img
              src={image}
              alt={title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        )}

        <div className="relative z-10 p-6 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <span
              className="font-display text-xs font-semibold tracking-wider"
              style={{ color: "var(--accent-rose)" }}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            {project.year && (
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                {project.year}
              </span>
            )}
          </div>

          <h3 className="font-display text-xl font-semibold">{title}</h3>

          <p
            className="text-sm leading-7"
            style={{ color: "var(--text-muted)" }}
          >
            {summary}
          </p>
        </div>
      </div>

      <div className="relative z-10 px-6 pb-6 pt-2 space-y-4">
        {stack.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {stack.map((tech) => (
              <span
                key={tech}
                className="text-xs px-3 py-1 rounded-full border border-[var(--border-color)] bg-[var(--bg-secondary)]"
                style={{ color: "var(--text-muted)" }}
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between pt-2 border-t border-[var(--border-color)]/70">
          <Link
            to={`/projects/${project.id}`}
            onClick={scrollToTopInstant}
            className="text-sm font-medium transition-transform duration-200 group-hover:translate-x-0.5"
            style={{ color: "var(--accent-rose)" }}
          >
            {lang === "ar" ? "تفاصيل المشروع" : "View Project"}{" "}
            <span aria-hidden="true">{lang === "ar" ? "←" : "→"}</span>
          </Link>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target={isExternalLive ? "_blank" : undefined}
              rel={isExternalLive ? "noopener noreferrer" : undefined}
              className="text-xs underline underline-offset-4"
              style={{ color: "var(--text-muted)" }}
            >
              {lang === "ar" ? "معاينة" : "Live"} ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}