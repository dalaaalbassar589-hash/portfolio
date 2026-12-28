import { useApp } from "../context/AppContext";

export default function WhatsAppFloat({ phone = "96393613458" }) {
  const { lang, theme } = useApp();

  const cleanPhone = phone.replace(/[^\d]/g, "");
  const message = encodeURIComponent(
    lang === "ar"
      ? "مرحباً دلع، شفت بورتفوليوك وحابة أتواصل معك بخصوص مشروع."
      : "Hi Dalaa, I saw your portfolio and would love to connect about a project."
  );
  const href = `https://wa.me/${cleanPhone}?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={lang === "ar" ? "تواصل عبر واتساب" : "Chat on WhatsApp"}
      className="group fixed bottom-5 end-5 z-40 inline-flex items-center gap-2.5 rounded-full px-3.5 py-3 border backdrop-blur-xl transition-all duration-300 hover:-translate-y-1"
      style={{
        background:
          theme === "dark"
            ? "color-mix(in srgb, var(--bg-card) 82%, transparent)"
            : "color-mix(in srgb, var(--bg-main) 88%, transparent)",
        borderColor: "color-mix(in srgb, var(--accent-rose) 45%, var(--border-color))",
        color: "var(--text-main)",
        boxShadow:
          theme === "dark"
            ? "0 12px 30px -10px rgba(0,0,0,0.65), 0 0 18px -6px var(--accent-rose)"
            : "0 12px 28px -12px rgba(184,74,120,0.38)",
      }}
    >
      <span
        className="relative flex h-9 w-9 items-center justify-center rounded-full shrink-0"
        style={{
          background: "linear-gradient(135deg, var(--accent-rose), #d97a9e)",
          color: "var(--bg-main)",
        }}
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full animate-ping opacity-20"
          style={{ background: "var(--accent-rose)" }}
        />
        <svg className="h-4 w-4 relative z-10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.52 3.48A11.82 11.82 0 0012.07 0C5.5 0 .16 5.34.16 11.91c0 2.1.55 4.15 1.6 5.96L0 24l6.33-1.66a11.88 11.88 0 005.74 1.46h.01c6.57 0 11.91-5.34 11.91-11.91 0-3.18-1.24-6.17-3.47-8.41zm-8.44 18.3h-.01a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.85 9.85 0 01-1.51-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 012.89 7c0 5.45-4.44 9.89-9.89 9.89zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5s1.07 2.9 1.22 3.1c.15.2 2.11 3.22 5.11 4.52.71.31 1.27.49 1.7.63.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" />
        </svg>
      </span>

      <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs font-medium opacity-0 transition-all duration-300 group-hover:max-w-[110px] group-hover:opacity-100 pe-1">
        {lang === "ar" ? "واتساب" : "WhatsApp"}
      </span>
    </a>
  );
}