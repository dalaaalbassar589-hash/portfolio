import { useMemo, useState } from "react";
import { useApp } from "../context/AppContext";

const CORE_SKILLS = new Set(["React", "Tailwind CSS", "JavaScript", "Figma", "Git & GitHub"]);

const REST_TILTS = [
  { rx: 2.2, ry: -3.2, tz: 0 },
  { rx: 3.4, ry: 0, tz: 10 },
  { rx: 2.2, ry: 3.2, tz: 0 },
];

export default function SkillsSection() {
  const { t, lang } = useApp();
  const categories = t?.skills?.categories ?? [];
  const [activeTab, setActiveTab] = useState("all");

  const visibleCategories = useMemo(() => {
    if (activeTab === "all") return categories;
    return categories.filter((c) => c.name === activeTab);
  }, [categories, activeTab]);

  const handleMouseMove = (e, idx) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const px = x / rect.width - 0.5; // -0.5 .. 0.5
    const py = y / rect.height - 0.5; // -0.5 .. 0.5

    const rx = (-py * 12).toFixed(2);
    const ry = (px * 14).toFixed(2);

    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    el.style.setProperty("--rx", `${rx}deg`);
    el.style.setProperty("--ry", `${ry}deg`);
    el.style.setProperty("--tz", "16px");
    el.dataset.hovering = "true";
    el.dataset.idx = String(idx);
  };

  const handleMouseLeave = (e, idx) => {
    const el = e.currentTarget;
    const base = REST_TILTS[idx % REST_TILTS.length];
    el.dataset.hovering = "false";
    el.style.setProperty("--mx", "50%");
    el.style.setProperty("--my", "50%");
    el.style.setProperty("--rx", `${base.rx}deg`);
    el.style.setProperty("--ry", `${base.ry}deg`);
    el.style.setProperty("--tz", `${base.tz}px`);
  };

  return (
    <section id="skills" className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold">
            {t?.skills?.title}
          </h2>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            {t?.skills?.subtitle}
          </p>
        </div>

        {/* فلاتر تفاعلية */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className="px-3.5 py-1.5 rounded-full text-xs font-medium border transition cursor-pointer"
            style={
              activeTab === "all"
                ? {
                    background: "var(--accent-rose)",
                    color: "var(--bg-main)",
                    borderColor: "var(--accent-rose)",
                  }
                : {
                    borderColor: "var(--border-color)",
                    color: "var(--text-muted)",
                    background: "var(--bg-card)",
                  }
            }
          >
            {lang === "ar" ? "الكل" : "All"}
          </button>

          {categories.map((cat) => {
            const active = activeTab === cat.name;
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => setActiveTab(cat.name)}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium border transition cursor-pointer"
                style={
                  active
                    ? {
                        background: "var(--accent-rose)",
                        color: "var(--bg-main)",
                        borderColor: "var(--accent-rose)",
                      }
                    : {
                        borderColor: "var(--border-color)",
                        color: "var(--text-muted)",
                        background: "var(--bg-card)",
                      }
                }
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      <div
        className={`skills-3d-grid grid grid-cols-1 ${
          visibleCategories.length === 1 ? "max-w-2xl" : "md:grid-cols-3"
        } gap-6`}
      >
        {visibleCategories.map((group, idx) => {
          const items = group.items ?? [];
          const base = REST_TILTS[idx % REST_TILTS.length];

          return (
            <div
              key={group.name}
              onMouseMove={(e) => handleMouseMove(e, idx)}
              onMouseLeave={(e) => handleMouseLeave(e, idx)}
              style={{
                "--rx": `${base.rx}deg`,
                "--ry": `${base.ry}deg`,
                "--tz": `${base.tz}px`,
              }}
              className="skill-3d-card skill-spotlight-card group relative overflow-hidden rounded-3xl border border-[var(--border-color)]/90 bg-[var(--bg-card)] p-6"
            >
              {/* طبقة إضاءة تتبع الماوس */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    "radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), var(--accent-rose-soft), transparent 70%)",
                }}
              />

              {/* حافة علوية خفيفة لتعزيز العمق */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 top-0 h-px opacity-70"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, var(--accent-rose), transparent)",
                }}
              />

              <div className="relative z-10 space-y-5 [transform:translateZ(18px)]">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span
                      className="text-[11px] font-mono tracking-wider uppercase"
                      style={{ color: "var(--accent-rose)" }}
                    >
                      0{idx + 1}
                    </span>
                    <h3 className="font-display text-base font-semibold">
                      {group.name}
                    </h3>
                  </div>

                  <span
                    className="px-2.5 py-1 rounded-full text-[11px] font-medium border border-[var(--border-color)] bg-[var(--bg-secondary)]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {items.length} {lang === "ar" ? "تقنية" : "skills"}
                  </span>
                </div>

                {/* شريط تقدم جمالي يعكس كثافة المجموعة */}
                <div className="h-1 w-full rounded-full overflow-hidden bg-[var(--bg-secondary)]">
                  <div
                    className="h-full rounded-full transition-all duration-500 group-hover:w-full"
                    style={{
                      width: `${Math.min(100, 35 + items.length * 10)}%`,
                      background:
                        "linear-gradient(90deg, var(--accent-rose), transparent)",
                    }}
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => {
                    const isCore = CORE_SKILLS.has(skill);
                    return (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 hover:-translate-y-0.5"
                        style={
                          isCore
                            ? {
                                borderColor:
                                  "color-mix(in srgb, var(--accent-rose) 55%, transparent)",
                                background: "var(--accent-rose-soft)",
                                color: "var(--text-main)",
                              }
                            : {
                                borderColor: "var(--border-color)",
                                background: "var(--bg-secondary)",
                                color: "var(--text-muted)",
                              }
                        }
                      >
                        {isCore && (
                          <span
                            className="h-1.5 w-1.5 rounded-full animate-pulse"
                            style={{ background: "var(--accent-rose)" }}
                          />
                        )}
                        {skill}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}