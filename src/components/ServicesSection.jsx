import { useState } from "react";
import { useApp } from "../context/AppContext";

const SERVICE_META = [
  {
    badgeAr: "الأداء والتجاوب",
    badgeEn: "Performance & RWD",
    deliverablesAr: ["React + Tailwind CSS", "سرعة تحميل عالية", "اختبار على كل الشاشات"],
    deliverablesEn: ["React + Tailwind CSS", "Fast load times", "Cross-device QA"],
  },
  {
    badgeAr: "الهوية البصرية",
    badgeEn: "Visual Craft",
    deliverablesAr: ["تناسق الألوان والخطوط", "حركات ناعمة مدروسة", "وضوح تجربة المستخدم"],
    deliverablesEn: ["Color & type harmony", "Subtle motion cues", "Clear UX hierarchy"],
  },
  {
    badgeAr: "من Figma إلى كود",
    badgeEn: "Design to Code",
    deliverablesAr: ["مكوّنات قابلة لإعادة الاستخدام", "دقة التفاصيل", "جاهزية للتوسع"],
    deliverablesEn: ["Reusable components", "Pixel-aware polish", "Scalable structure"],
  },
];

export default function ServicesSection() {
  const { t, lang } = useApp();
  const items = t?.services?.items ?? [];
  const [activeIndex, setActiveIndex] = useState(0);

  if (!items.length) return null;

  const current = items[activeIndex] ?? items[0];
  const meta = SERVICE_META[activeIndex % SERVICE_META.length];
  const deliverables = lang === "ar" ? meta.deliverablesAr : meta.deliverablesEn;

  const handleSpotlightMove = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
  };

  return (
    <section id="services" className="space-y-8">
      <div className="space-y-2">
        <h2 className="font-display text-2xl sm:text-3xl font-bold">
          {t?.services?.title}
        </h2>
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
          {t?.services?.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1.35fr] gap-6 items-stretch">
        {/* قائمة الخدمات التفاعلية */}
        <div className="flex flex-col gap-3">
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            const num = String(idx + 1).padStart(2, "0");

            return (
              <button
                key={item.title}
                type="button"
                onClick={() => setActiveIndex(idx)}
                onMouseMove={handleSpotlightMove}
                className="service-tab-btn group relative overflow-hidden text-start rounded-2xl border px-5 py-4 cursor-pointer flex items-center justify-between gap-4"
                style={
                  isActive
                    ? {
                        background:
                          "linear-gradient(135deg, var(--accent-rose-soft), var(--bg-card) 80%)",
                        borderColor: "var(--accent-rose)",
                      }
                    : {
                        background: "var(--bg-card)",
                        borderColor: "var(--border-color)",
                      }
                }
              >
                {/* هالة ماوس ناعمة */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background:
                      "radial-gradient(210px circle at var(--mx, 50%) var(--my, 50%), var(--accent-rose-soft), transparent 72%)",
                  }}
                />

                <div className="relative z-10 flex items-center gap-4 min-w-0">
                  <span
                    className="font-mono text-xs font-semibold px-2.5 py-1 rounded-lg border shrink-0 transition-transform duration-300 group-hover:scale-105"
                    style={{
                      color: isActive ? "var(--bg-main)" : "var(--accent-rose)",
                      background: isActive ? "var(--accent-rose)" : "var(--bg-secondary)",
                      borderColor: isActive
                        ? "var(--accent-rose)"
                        : "var(--border-color)",
                    }}
                  >
                    {num}
                  </span>
                  <span className="font-display text-sm sm:text-base font-semibold truncate">
                    {item.title}
                  </span>
                </div>

                <span
                  className="relative z-10 text-sm shrink-0 transition-all duration-300 group-hover:translate-x-1"
                  style={{
                    color: isActive ? "var(--accent-rose)" : "var(--text-muted)",
                    transform: isActive ? "scale(1.2)" : "scale(1)",
                  }}
                >
                  {isActive ? "◆" : "◇"}
                </span>
              </button>
            );
          })}
        </div>

        {/* لوحة المعاينة التفاعلية */}
        <div
          key={activeIndex}
          onMouseMove={handleSpotlightMove}
          className="service-stage-enter group relative overflow-hidden rounded-3xl border border-[var(--border-color)] p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors duration-300 hover:border-[var(--accent-rose)]/55"
          style={{
            background:
              "radial-gradient(420px circle at 85% 15%, var(--accent-rose-soft), var(--bg-card) 68%)",
          }}
        >
          {/* إضاءة تتبع الماوس داخل اللوحة */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background:
                "radial-gradient(300px circle at var(--mx, 50%) var(--my, 50%), var(--accent-rose-soft), transparent 72%)",
            }}
          />

          <div className="relative z-10 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className="text-xs font-medium px-3 py-1 rounded-full border transition-transform duration-300 group-hover:-translate-y-0.5"
                style={{
                  color: "var(--accent-rose)",
                  borderColor: "color-mix(in srgb, var(--accent-rose) 45%, transparent)",
                  background: "var(--bg-card)",
                }}
              >
                {lang === "ar" ? meta.badgeAr : meta.badgeEn}
              </span>
              <span
                className="font-mono text-xs"
                style={{ color: "var(--text-muted)" }}
              >
                0{activeIndex + 1} / 0{items.length}
              </span>
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-bold leading-snug">
              {current.title}
            </h3>

            <p
              className="text-sm sm:text-base leading-8"
              style={{ color: "var(--text-muted)" }}
            >
              {current.desc}
            </p>
          </div>

          <div className="relative z-10 space-y-5 pt-4 border-t border-[var(--border-color)]/70">
            <div className="flex flex-wrap gap-2">
              {deliverables.map((point) => (
                <span
                  key={point}
                  className="text-xs px-3 py-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-secondary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-rose)]/50"
                  style={{ color: "var(--text-main)" }}
                >
                  ✓ {point}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <a
                href="#contact"
                className="service-cta-shimmer inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-transform duration-200 hover:-translate-y-0.5"
                style={{
                  background: "var(--accent-rose)",
                  color: "var(--bg-main)",
                }}
              >
                <span>{lang === "ar" ? "اطلب هذه الخدمة" : "Request Service"}</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  ↗
                </span>
              </a>

              <div className="flex gap-1.5">
                {items.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Service ${i + 1}`}
                    onClick={() => setActiveIndex(i)}
                    className="h-2 rounded-full transition-all duration-300 hover:opacity-90 cursor-pointer"
                    style={{
                      width: i === activeIndex ? "24px" : "8px",
                      background:
                        i === activeIndex ? "var(--accent-rose)" : "var(--border-color)",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}