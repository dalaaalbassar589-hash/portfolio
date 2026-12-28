import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

const SECTION_IDS = ["hero", "about", "skills", "services", "projects", "contact"];

export default function Navbar() {
  const { t, lang, toggleLang, theme, toggleTheme } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const headerRef = useRef(null);
  const [activeSection, setActiveSection] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);

  const getHeaderOffset = () => {
    const h = headerRef.current?.getBoundingClientRect().height ?? 64;
    return Math.round(h + 16);
  };

  useEffect(() => {
    if (location.pathname.startsWith("/projects")) {
      setActiveSection("projects");
      return;
    }

    const updateActiveOnScroll = () => {
      const offset = getHeaderOffset() + 56;
      let current = "hero";

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= offset) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    updateActiveOnScroll();
    window.addEventListener("scroll", updateActiveOnScroll, { passive: true });
    window.addEventListener("resize", updateActiveOnScroll);
    return () => {
      window.removeEventListener("scroll", updateActiveOnScroll);
      window.removeEventListener("resize", updateActiveOnScroll);
    };
  }, [location.pathname]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;

    const offset = getHeaderOffset();
    const targetY = Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset);

    window.scrollTo({
      top: targetY,
      behavior: "smooth",
    });
  };

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setActiveSection(id);
    setMenuOpen(false);

    if (location.pathname !== "/") {
      navigate("/");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          scrollToSection(id);
        });
      });
    } else {
      requestAnimationFrame(() => {
        scrollToSection(id);
      });
    }
  };

  const navItems = [
    { id: "hero", label: t.nav.home },
    { id: "about", label: t.nav.about },
    { id: "skills", label: t.nav.skills },
    { id: "services", label: t.nav.services },
    { id: "projects", label: t.nav.projects },
    { id: "contact", label: t.nav.contact },
  ];

  return (
    <header
      ref={headerRef}
      className="glass-nav sticky top-0 z-50 transition-colors duration-300"
    >
      <div className="max-w-5xl mx-auto px-5 h-16 flex items-center justify-between gap-3">
        <Link
          to="/"
          onClick={(e) => handleNavClick(e, "hero")}
          aria-label={t.brandName}
          className="inline-flex items-center shrink-0 group transition-transform duration-300 hover:scale-105"
        >
          <img
            src="/butterfly-logo.png"
            alt={t.brandName}
            className="h-12 sm:h-14 w-auto object-contain select-none"
            style={{
              filter:
                theme === "dark"
                  ? "brightness(1.22) contrast(1.15) drop-shadow(0 0 10px rgba(236, 140, 175, 0.45))"
                  : "contrast(1.12) drop-shadow(0 2px 6px rgba(184, 74, 120, 0.25))",
            }}
          />
        </Link>

        <nav className="hidden md:flex items-center gap-1 p-1 rounded-full border border-[var(--border-color)]/70 bg-[var(--bg-card)]/35">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className="group relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm transition-all duration-300 hover:-translate-y-[1px]"
                style={{
                  color: isActive ? "var(--accent-rose)" : "var(--text-muted)",
                  fontWeight: isActive ? 600 : 400,
                  background: isActive
                    ? "linear-gradient(135deg, var(--accent-rose-soft), transparent)"
                    : "transparent",
                  boxShadow: isActive
                    ? "inset 0 1px 0 rgba(255,255,255,0.22), 0 6px 18px -8px var(--accent-rose)"
                    : "none",
                }}
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full transition-all duration-300"
                  style={{
                    background: "var(--accent-rose)",
                    opacity: isActive ? 1 : 0,
                    transform: isActive ? "scale(1)" : "scale(0.2)",
                    boxShadow: isActive ? "0 0 10px var(--accent-rose)" : "none",
                  }}
                />
                <span className="relative z-10 transition-colors duration-200 group-hover:text-[var(--accent-rose)]">
                  {item.label}
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 50%, var(--accent-rose-soft), transparent 75%)",
                  }}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            className="px-3 py-1.5 rounded-full text-xs border border-[var(--border-color)] transition-all duration-200 hover:-translate-y-[1px] hover:border-[var(--accent-rose)]/60 hover:bg-[var(--accent-rose-soft)] cursor-pointer"
          >
            {theme === "dark" ? t.themeToggle.light : t.themeToggle.dark}
          </button>

          <button
            type="button"
            onClick={toggleLang}
            className="px-3 py-1.5 rounded-full text-xs font-medium border border-[var(--border-color)] transition-all duration-200 hover:-translate-y-[1px] hover:border-[var(--accent-rose)]/60 hover:bg-[var(--accent-rose-soft)] cursor-pointer"
            style={{ color: "var(--accent-rose)" }}
          >
            {t.langToggle}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={lang === "ar" ? "فتح القائمة" : "Toggle menu"}
            aria-expanded={menuOpen}
            className="md:hidden w-9 h-9 rounded-full flex items-center justify-center border border-[var(--border-color)] transition-all duration-200 hover:border-[var(--accent-rose)]/60 hover:bg-[var(--accent-rose-soft)] cursor-pointer"
            style={{ color: "var(--accent-rose)" }}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="md:hidden px-5 pb-4 pt-2 border-t border-[var(--border-color)]/70 flex flex-col gap-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm transition-colors"
                style={{
                  color: isActive ? "var(--accent-rose)" : "var(--text-muted)",
                  fontWeight: isActive ? 600 : 400,
                  background: isActive ? "var(--accent-rose-soft)" : "transparent",
                }}
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full"
                  style={{
                    background: "var(--accent-rose)",
                    opacity: isActive ? 1 : 0.35,
                  }}
                />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}