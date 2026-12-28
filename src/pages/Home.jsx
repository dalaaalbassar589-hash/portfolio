import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import { useApp } from "../context/AppContext";
import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";
import SkillsSection from "../components/SkillsSection";
import ServicesSection from "../components/ServicesSection";

export default function Home() {
  const { t, lang } = useApp();
  const [linkedinNotice, setLinkedinNotice] = useState(false);
  const [processProgress, setProcessProgress] = useState(0);
  const processSectionRef = useRef(null);
  const stepRefs = useRef([]);

  const githubUrl = t.contact.githubUrl || "https://github.com/dalaaalbassar589-hash";
  const linkedinUrl = t.contact.linkedinUrl || "#";
  const instagramUrl =
    t.contact.instagramUrl || "https://www.instagram.com/dalaaalbassar?bqrl=ZmNpemI0dDVlMzR0";
  const facebookUrl = t.contact.facebookUrl || "https://www.facebook.com/share/1A5xmL9C75/";
  const isLinkedinReady = Boolean(linkedinUrl && linkedinUrl !== "#");

  const handleLinkedinClick = (e) => {
    if (!isLinkedinReady) {
      e.preventDefault();
      setLinkedinNotice(true);
      setTimeout(() => setLinkedinNotice(false), 3000);
    }
  };

  const handleSpotlightMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mx", `${x}px`);
    e.currentTarget.style.setProperty("--my", `${y}px`);
  };

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    AOS.init({
      duration: 850,
      easing: "ease-out-cubic",
      once: true,
      offset: 70,
      disable: prefersReduced,
    });
  }, []);

  useEffect(() => {
    AOS.refresh();
  }, [lang]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setProcessProgress(1);
      return;
    }

    let rafId = null;
    let current = 0;

    const update = () => {
      const section = processSectionRef.current;
      let target = 0;

      if (section) {
        const rect = section.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        const start = vh * 0.78;
        const end = vh * 0.25;
        const total = rect.height - (start - end) + vh * 0.35;
        target = Math.max(0, Math.min(1, (start - rect.top) / Math.max(total, 1)));
      }

      current += (target - current) * 0.12;
      setProcessProgress(Number(current.toFixed(4)));

      if (Math.abs(target - current) > 0.002) {
        rafId = requestAnimationFrame(update);
      } else {
        rafId = null;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [t.process.items.length]);

  const totalSteps = Math.max(t.process.items.length, 1);

  return (
    <div className="max-w-5xl mx-auto px-5 py-6 sm:py-10 space-y-24 overflow-x-clip">
      {/* 1. قسم الترحيب */}
      <section
        id="hero"
        className="relative pt-4 sm:pt-6 pb-0 border-b border-[var(--border-color)] overflow-hidden"
      >
        <div
          aria-hidden="true"
          data-aos="fade-down"
          data-aos-duration="950"
          className="pointer-events-none select-none absolute inset-x-0 top-2 sm:top-4 z-0 flex justify-center px-4 overflow-visible"
        >
          <span
            dir="ltr"
            className="whitespace-nowrap leading-[1.08] text-[clamp(3.6rem,14vw,9.8rem)] opacity-[0.16] origin-center scale-x-105"
            style={{
              fontFamily: "'Alex Brush', 'Great Vibes', cursive",
              color: "var(--accent-rose)",
            }}
          >
            Portfolio
          </span>
        </div>

        <div className="relative z-10 pt-8 sm:pt-12 grid grid-cols-1 md:grid-cols-[1.04fr_0.96fr] items-end gap-8 md:gap-10">
          <div
            data-aos="fade-up"
            data-aos-delay="120"
            className="space-y-5 pb-14 sm:pb-16 min-w-0"
          >
            <p className="text-sm font-medium" style={{ color: "var(--accent-rose)" }}>
              {t.hero.greeting}
            </p>
            <div className="space-y-2.5">
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
                {t.brandName}
              </h1>
              <p className="text-lg sm:text-xl" style={{ color: "var(--text-muted)" }}>
                {t.role}
              </p>
            </div>
            <p
              className="max-w-xl text-base leading-8 border-s-2 ps-4"
              style={{
                color: "var(--text-muted)",
                borderColor: "var(--accent-rose)",
              }}
            >
              {t.hero.subtitle}
            </p>

            <div className="pt-2 flex items-baseline gap-3">
              <span
                dir="ltr"
                className="text-3xl sm:text-4xl leading-none select-none"
                style={{
                  fontFamily: "'Alex Brush', 'Great Vibes', cursive",
                  color: "var(--accent-rose)",
                }}
              >
                Dalaa Albassar
              </span>
              <span
                className="text-[11px] uppercase tracking-[0.2em]"
                style={{ color: "var(--text-muted)" }}
              >
                {lang === "ar" ? "توقيع" : "Signature"}
              </span>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 sm:gap-3 pt-2">
              <a
                href="#projects"
                className="whitespace-nowrap px-4 sm:px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 hover:-translate-y-[1px] hover:opacity-95"
                style={{ background: "var(--accent-rose)", color: "var(--bg-main)" }}
              >
                {t.hero.primaryCta}
              </a>
              <a
                href="#contact"
                className="whitespace-nowrap px-4 sm:px-5 py-2.5 rounded-full text-sm font-medium border border-[var(--border-color)] transition-all duration-300 hover:-translate-y-[1px] hover:bg-[var(--accent-rose-soft)]"
              >
                {t.hero.secondaryCta}
              </a>
              <a
                href="/cv.pdf"
                download
                className="whitespace-nowrap inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-full text-sm font-medium border border-[var(--accent-rose)]/45 transition-all duration-300 hover:-translate-y-[1px] hover:bg-[var(--accent-rose-soft)]"
                style={{ color: "var(--accent-rose)" }}
              >
                <span aria-hidden="true">↓</span>
                <span>{lang === "ar" ? "تحميل CV" : "Download CV"}</span>
              </a>
            </div>
          </div>

          <div
            data-aos="fade-left"
            data-aos-delay="180"
            className="relative w-full min-w-0 flex items-end justify-center md:justify-end -mt-8 sm:-mt-14 md:-mt-20"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-[15.5rem] sm:-bottom-[17.5rem] w-[26rem] h-[26rem] sm:w-[34rem] sm:h-[34rem] md:w-[39rem] md:h-[39rem] rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 50% 42%, color-mix(in srgb, var(--accent-rose) 32%, transparent) 0%, color-mix(in srgb, var(--accent-rose) 18%, transparent) 68%, transparent 100%)",
              }}
            />

            <img
              src="/avatar.jpg"
              alt={t.brandName}
              className="relative z-10 w-full max-w-[28rem] sm:max-w-[32rem] md:max-w-[36.5rem] h-auto max-h-[42rem] md:max-h-[47rem] object-cover object-top origin-bottom md:scale-105 select-none"
            />
          </div>
        </div>
      </section>

      {/* 2. قسم عني */}
      <section
        id="about"
        data-aos="fade-up"
        className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start"
      >
        <div className="md:col-span-2 space-y-4" data-aos="fade-right">
          <h2 className="font-display text-2xl sm:text-3xl font-bold">
            {t.about.title}
          </h2>
          {t.about.paragraphs.map((text, index) => (
            <p
              key={index}
              className="text-base leading-8"
              style={{ color: "var(--text-muted)" }}
            >
              {text}
            </p>
          ))}
        </div>

        <div
          data-aos="fade-left"
          data-aos-delay="120"
          className="card-3d p-6 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-secondary)] space-y-4"
        >
          {t.about.quickFacts.map((fact) => (
            <div key={fact.label} className="space-y-1">
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                {fact.label}
              </p>
              <p className="text-sm font-medium">{fact.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. قسم المهارات */}
      <div data-aos="fade-up">
        <SkillsSection />
      </div>

      {/* 4. قسم الخدمات */}
      <div data-aos="fade-up" data-aos-delay="80">
        <ServicesSection />
      </div>

      {/* 5. قسم كيف بشتغل: حركة مستمرة وناعمة مع التمرير */}
      <section
        id="process"
        ref={processSectionRef}
        data-aos="fade-up"
        className="space-y-10"
      >
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-center">
          {t.process.title}
        </h2>

        <div className="relative py-2">
          <div className="relative space-y-6 sm:space-y-0">
            {t.process.items.map((item, idx) => {
              const stepThreshold = idx / totalSteps;
              const localProgress = Math.max(
                0,
                Math.min(1, (processProgress - stepThreshold + 0.14) / 0.24)
              );
              const lineProgress = Math.max(
                0,
                Math.min(1, (processProgress - (idx + 0.15) / totalSteps) / (1 / totalSteps))
              );
              const isLast = idx === t.process.items.length - 1;
              const isEven = idx % 2 === 0;
              const isActive = localProgress > 0.55;

              return (
                <div
                  key={item.step}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  onMouseMove={handleSpotlightMove}
                  className="skill-spotlight-card group relative grid grid-cols-[44px_1fr] sm:grid-cols-[1fr_56px_1fr] items-stretch gap-x-4 sm:gap-x-8"
                >
                  {/* كرت الجانب الأيسر */}
                  <div
                    className={`hidden sm:flex items-center pb-10 ${
                      isEven ? "justify-end" : "invisible pointer-events-none"
                    }`}
                  >
                    <div
                      className="relative z-10 w-full max-w-md border-r-2 pr-5 py-2 text-right transition-transform duration-300 ease-out group-hover:-translate-x-1.5 group-hover:-translate-y-0.5"
                      style={{
                        borderColor: "var(--accent-rose)",
                        opacity: 0.2 + localProgress * 0.8,
                        transform: `translate3d(${(1 - localProgress) * -18}px, 0, 0)`,
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none select-none font-display text-5xl font-bold leading-none opacity-[0.09] transition-all duration-300 group-hover:opacity-[0.17] group-hover:-translate-y-1 block -mb-5"
                        style={{ color: "var(--accent-rose)" }}
                      >
                        {item.step}
                      </span>
                      <h3 className="relative z-10 font-display text-lg font-semibold transition-colors duration-300 group-hover:text-[var(--accent-rose)]">
                        {item.title}
                      </h3>
                      <p
                        className="relative z-10 mt-1.5 text-sm leading-7"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  {/* العمود الأوسط */}
                  <div className="relative z-10 flex flex-col items-center">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border font-display text-xs font-semibold transition-transform duration-300 group-hover:scale-110"
                      style={{
                        borderColor: "var(--accent-rose)",
                        color: isActive ? "var(--bg-main)" : "var(--accent-rose)",
                        background: isActive ? "var(--accent-rose)" : "var(--bg-main)",
                        transform: `scale(${0.88 + localProgress * 0.14})`,
                      }}
                    >
                      {item.step}
                    </span>

                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className="my-1.5 w-[2px] flex-1 min-h-[3.8rem] rounded-full bg-[var(--border-color)] overflow-hidden"
                      >
                        <span
                          className="block w-full h-full origin-top"
                          style={{
                            background: "var(--accent-rose)",
                            transform: `scaleY(${lineProgress})`,
                          }}
                        />
                      </span>
                    )}
                  </div>

                  {/* كرت الجانب الأيمن + الموبايل */}
                  <div
                    className={`flex items-center pb-8 sm:pb-10 ${
                      isEven ? "sm:invisible sm:pointer-events-none" : "justify-start"
                    }`}
                  >
                    <div
                      className="relative z-10 w-full max-w-md border-s-2 ps-5 py-2 transition-transform duration-300 ease-out group-hover:translate-x-1.5 group-hover:-translate-y-0.5"
                      style={{
                        borderColor: "var(--accent-rose)",
                        opacity: 0.2 + localProgress * 0.8,
                        transform: `translate3d(${(1 - localProgress) * 18}px, 0, 0)`,
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none select-none font-display text-5xl font-bold leading-none opacity-[0.09] transition-all duration-300 group-hover:opacity-[0.17] group-hover:-translate-y-1 block -mb-5"
                        style={{ color: "var(--accent-rose)" }}
                      >
                        {item.step}
                      </span>
                      <h3 className="relative z-10 font-display text-lg font-semibold transition-colors duration-300 group-hover:text-[var(--accent-rose)]">
                        {item.title}
                      </h3>
                      <p
                        className="relative z-10 mt-1.5 text-sm leading-7"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. قسم المشاريع: كروت نصية فقط في الرئيسية */}
      <section id="projects" data-aos="fade-up" className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              {t.projectsSection.title}
            </h2>
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>
              {t.projectsSection.subtitle}
            </p>
          </div>
          <Link
            to="/projects"
            className="text-sm underline underline-offset-4"
            style={{ color: "var(--accent-rose)" }}
          >
            {t.nav.projects}
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.id}
              data-aos="fade-up"
              data-aos-delay={Math.min(index * 90, 270)}
            >
              <ProjectCard project={project} index={index} hideImage />
            </div>
          ))}
        </div>
      </section>

      {/* 7. قسم المسار والتعلّم */}
      <section id="journey" data-aos="fade-up" className="space-y-8">
        <h2 className="font-display text-2xl sm:text-3xl font-bold">
          {t.journey.title}
        </h2>
        <div className="space-y-6 border-s border-[var(--border-color)] ps-6">
          {t.journey.items.map((item, idx) => (
            <div
              key={idx}
              data-aos="fade-up"
              data-aos-delay={Math.min(idx * 90, 270)}
              className="space-y-1.5"
            >
              <p className="text-xs font-medium" style={{ color: "var(--accent-rose)" }}>
                {item.period}
              </p>
              <h3 className="font-display text-lg font-semibold">{item.title}</h3>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                {item.place}
              </p>
              <p
                className="text-sm leading-7 max-w-2xl"
                style={{ color: "var(--text-muted)" }}
              >
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. قسم التواصل */}
      <section
        id="contact"
        data-aos="fade-up"
        className="pt-10 border-t border-[var(--border-color)] space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2 max-w-md">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              {t.contact.title}
            </h2>
            <p className="text-sm leading-7" style={{ color: "var(--text-muted)" }}>
              {t.contact.subtitle}
            </p>
          </div>

          <a
            href={`mailto:${t.contact.email}`}
            className="text-base sm:text-lg font-medium underline underline-offset-4 break-all"
            style={{ color: "var(--accent-rose)" }}
          >
            {t.contact.email}
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* GitHub */}
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            data-aos="fade-right"
            className="card-3d flex items-center justify-between gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] px-5 py-4 hover:border-[var(--accent-rose)]/60 transition"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)]"
                style={{ color: "var(--accent-rose)" }}
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </span>
              <div className="min-w-0">
                <div className="font-display text-base font-semibold">
                  {t.contact.github}
                </div>
                <div className="text-xs truncate" style={{ color: "var(--text-muted)" }}>
                  {githubUrl.replace(/^https?:\/\//, "")}
                </div>
              </div>
            </div>
            <span className="text-base font-semibold shrink-0" style={{ color: "var(--accent-rose)" }}>
              ↗
            </span>
          </a>

          {/* LinkedIn */}
          <a
            href={isLinkedinReady ? linkedinUrl : "#contact"}
            target={isLinkedinReady ? "_blank" : undefined}
            rel={isLinkedinReady ? "noreferrer" : undefined}
            onClick={handleLinkedinClick}
            data-aos="fade-left"
            data-aos-delay="100"
            className="card-3d flex items-center justify-between gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] px-5 py-4 hover:border-[var(--accent-rose)]/60 transition"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)]"
                style={{ color: "var(--accent-rose)" }}
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </span>
              <div className="min-w-0">
                <div className="font-display text-base font-semibold flex items-center gap-2">
                  <span>{t.contact.linkedin}</span>
                  {!isLinkedinReady && (
                    <span
                      className="text-[11px] px-2 py-0.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-secondary)] font-normal"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {lang === "ar" ? "قريباً" : "Soon"}
                    </span>
                  )}
                </div>
                <div className="text-xs truncate" style={{ color: "var(--text-muted)" }}>
                  {isLinkedinReady
                    ? linkedinUrl.replace(/^https?:\/\//, "")
                    : lang === "ar"
                    ? "سيتم إضافة الحساب قريباً"
                    : "Profile link coming soon"}
                </div>
              </div>
            </div>
            <span className="text-base font-semibold shrink-0" style={{ color: "var(--accent-rose)" }}>
              {isLinkedinReady ? "↗" : "•"}
            </span>
          </a>

          {/* Instagram */}
          <a
            href={instagramUrl}
            target="_blank"
            rel="noreferrer"
            data-aos="fade-right"
            data-aos-delay="120"
            className="card-3d flex items-center justify-between gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] px-5 py-4 hover:border-[var(--accent-rose)]/60 transition"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)]"
                style={{ color: "var(--accent-rose)" }}
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </span>
              <div className="min-w-0">
                <div className="font-display text-base font-semibold">
                  {t.contact.instagram || "Instagram"}
                </div>
                <div className="text-xs truncate" style={{ color: "var(--text-muted)" }}>
                  @dalaaalbassar
                </div>
              </div>
            </div>
            <span className="text-base font-semibold shrink-0" style={{ color: "var(--accent-rose)" }}>
              ↗
            </span>
          </a>

          {/* Facebook */}
          <a
            href={facebookUrl}
            target="_blank"
            rel="noreferrer"
            data-aos="fade-left"
            data-aos-delay="180"
            className="card-3d flex items-center justify-between gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] px-5 py-4 hover:border-[var(--accent-rose)]/60 transition"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)]"
                style={{ color: "var(--accent-rose)" }}
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </span>
              <div className="min-w-0">
                <div className="font-display text-base font-semibold">
                  {t.contact.facebook || "Facebook"}
                </div>
                <div className="text-xs truncate" style={{ color: "var(--text-muted)" }}>
                  {lang === "ar" ? "حسابي على فيسبوك" : "Facebook profile"}
                </div>
              </div>
            </div>
            <span className="text-base font-semibold shrink-0" style={{ color: "var(--accent-rose)" }}>
              ↗
            </span>
          </a>
        </div>

        {linkedinNotice && (
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            {lang === "ar"
              ? "حساب LinkedIn قيد الإعداد حالياً؛ يمكنك التواصل عبر البريد أو زيارة GitHub."
              : "LinkedIn is being set up; feel free to reach out by email or visit GitHub."}
          </p>
        )}
      </section>
    </div>
  );
}