import { useApp } from "../context/AppContext";

export default function Footer() {
  const { t, theme } = useApp();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-color)]/70 py-6 mt-12">
      <div
        className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
        style={{ color: "var(--text-muted)" }}
      >
        <div className="inline-flex items-center gap-2.5">
          <img
            src="/butterfly-logo.png"
            alt={t?.brandName ?? "Dalaa Albassar"}
            className="h-12 sm:h-14 w-auto object-contain select-none transition-transform duration-300 hover:scale-105"
            style={{
              filter:
                theme === "dark"
                  ? "brightness(1.22) contrast(1.15) drop-shadow(0 0 10px rgba(236, 140, 175, 0.45))"
                  : "contrast(1.12) drop-shadow(0 2px 6px rgba(184, 74, 120, 0.25))",
            }}
          />
        </div>
        <span>
          © {year} — {t?.footer?.rights ?? "جميع الحقوق محفوظة"}
        </span>
      </div>
    </footer>
  );
}