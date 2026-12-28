import { useEffect, useLayoutEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { projects } from "../data/projects";

function scrollToTopInstant() {
  if ("scrollRestoration" in window.history) {
    window.history.scrollRestoration = "manual";
  }

  const html = document.documentElement;
  const prevBehavior = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";

  window.scrollTo(0, 0);
  html.scrollTop = 0;
  document.body.scrollTop = 0;

  requestAnimationFrame(() => {
    window.scrollTo(0, 0);
    html.scrollTop = 0;
    document.body.scrollTop = 0;
    html.style.scrollBehavior = prevBehavior;
  });
}

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { lang, t } = useApp();

  const foundIndex = projects.findIndex((item) => item.id === id);
  const index = foundIndex >= 0 ? foundIndex : 0;
  const project = projects[index];

  useLayoutEffect(() => {
    scrollToTopInstant();
  }, [id]);

  useEffect(() => {
    const timer = setTimeout(scrollToTopInstant, 0);
    return () => clearTimeout(timer);
  }, [id]);

  if (!project) return null;

  const prevProject = index > 0 ? projects[index - 1] : null;
  const nextProject = index < projects.length - 1 ? projects[index + 1] : null;

  const title = project.title?.[lang] || project.title?.ar || "";
  const shortDesc = project.shortDesc?.[lang] || project.shortDesc?.ar || "";
  const fullDesc = project.fullDesc?.[lang] || project.fullDesc?.ar || shortDesc;
  const challenge = project.challenge?.[lang] || project.challenge?.ar || "";
  const role = project.role?.[lang] || project.role?.ar || "";
  const highlights = project.highlights?.[lang] || project.highlights?.ar || [];
  const techList = Array.isArray(project.tech) ? project.tech : [];

  const handleBackToProjects = () => {
    navigate("/#projects");
    setTimeout(() => {
      const target = document.getElementById("projects");
      if (target) {
        target.scrollIntoView({ behavior: "auto", block: "start" });
      }
    }, 60);
  };

  const handleSwitchProject = (e, targetId) => {
    e.preventDefault();
    navigate(`/projects/${targetId}`);
    scrollToTopInstant();
    setTimeout(scrollToTopInstant, 60);
  };

  return (
    <article className="max-w-5xl mx-auto px-5 py-10 sm:py-14 space-y-12">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={handleBackToProjects}
          className="inline-flex items-center gap-2 text-sm cursor-pointer transition-opacity hover:opacity-80"
          style={{ color: "var(--accent-rose)" }}
        >
          <span aria-hidden="true">{lang === "ar" ? "→" : "←"}</span>
          <span>{t.projectsSection.backToProjects}</span>
        </button>

        <span
          className="text-xs font-medium px-3 py-1 rounded-full border border-[var(--border-color)]"
          style={{ color: "var(--text-muted)" }}
        >
          #{String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <header className="space-y-4 max-w-3xl">
        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
          {title}
        </h1>
        <p className="text-base sm:text-lg leading-8" style={{ color: "var(--text-muted)" }}>
          {shortDesc}
        </p>
      </header>

      {project.image && (
        <div className="overflow-hidden rounded-[2rem] border border-[var(--border-color)] bg-[var(--bg-secondary)] aspect-[16/9]">
          <img
            src={project.image}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        <div className="lg:col-span-2 space-y-8">
          <section className="space-y-3">
            <h2 className="font-display text-xl font-semibold">
              {lang === "ar" ? "نظرة عامة" : "Overview"}
            </h2>
            <p className="text-base leading-8" style={{ color: "var(--text-muted)" }}>
              {fullDesc}
            </p>
          </section>

          {challenge && (
            <section className="p-6 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-secondary)] space-y-2.5">
              <h2 className="font-display text-lg font-semibold">
                {lang === "ar" ? "التحدي والحل" : "Challenge & Approach"}
              </h2>
              <p className="text-sm sm:text-base leading-8" style={{ color: "var(--text-muted)" }}>
                {challenge}
              </p>
            </section>
          )}

          {highlights.length > 0 && (
            <section className="space-y-3">
              <h2 className="font-display text-xl font-semibold">
                {lang === "ar" ? "أبرز النقاط" : "Key Highlights"}
              </h2>
              <ul className="space-y-2.5">
                {highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm sm:text-base"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <span
                      className="mt-2 h-2 w-2 rounded-full shrink-0"
                      style={{ background: "var(--accent-rose)" }}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside className="p-6 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)]/70 space-y-6">
          {(project.liveUrl || project.githubUrl) && (
            <div className="flex flex-col gap-2.5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full text-center px-4 py-2.5 rounded-full text-sm font-medium transition-opacity hover:opacity-90"
                  style={{ background: "var(--accent-rose)", color: "var(--bg-main)" }}
                >
                  {t.projectsSection.liveDemo} ↗
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full text-center px-4 py-2.5 rounded-full text-sm font-medium border border-[var(--border-color)] transition-colors hover:bg-[var(--accent-rose-soft)]"
                >
                  {t.projectsSection.sourceCode}
                </a>
              )}
            </div>
          )}

          {(project.year || role) && (
            <div className="space-y-3 pt-2 border-t border-[var(--border-color)]">
              {project.year && (
                <div>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {lang === "ar" ? "السنة" : "Year"}
                  </p>
                  <p className="text-sm font-medium">{project.year}</p>
                </div>
              )}
              {role && (
                <div>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {lang === "ar" ? "الدور" : "Role"}
                  </p>
                  <p className="text-sm font-medium">{role}</p>
                </div>
              )}
            </div>
          )}

          {techList.length > 0 && (
            <div className="space-y-3 pt-2 border-t border-[var(--border-color)]">
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                {t.projectsSection.techUsed}
              </p>
              <div className="flex flex-wrap gap-2">
                {techList.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-full text-xs"
                    style={{
                      background: "var(--accent-rose-soft)",
                      color: "var(--accent-rose)",
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>

      {(prevProject || nextProject) && (
        <nav className="pt-8 border-t border-[var(--border-color)] flex items-center justify-between gap-4">
          {prevProject ? (
            <Link
              to={`/projects/${prevProject.id}`}
              onClick={(e) => handleSwitchProject(e, prevProject.id)}
              className="group space-y-1"
            >
              <span className="text-xs block" style={{ color: "var(--text-muted)" }}>
                {lang === "ar" ? "المشروع السابق" : "Previous"}
              </span>
              <span
                className="font-display font-semibold group-hover:underline"
                style={{ color: "var(--accent-rose)" }}
              >
                {prevProject.title?.[lang] || prevProject.title?.ar}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              to={`/projects/${nextProject.id}`}
              onClick={(e) => handleSwitchProject(e, nextProject.id)}
              className="group text-end space-y-1"
            >
              <span className="text-xs block" style={{ color: "var(--text-muted)" }}>
                {lang === "ar" ? "المشروع التالي" : "Next"}
              </span>
              <span
                className="font-display font-semibold group-hover:underline"
                style={{ color: "var(--accent-rose)" }}
              >
                {nextProject.title?.[lang] || nextProject.title?.ar}
              </span>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      )}
    </article>
  );
}