import { Globe, Palette, Satellite } from "lucide-react";

const THEME_LABELS = {
  ecospace: "EcoSpace",
  night: "Night",
  dark: "Dark",
  cyberpunk: "Cyber",
  light: "Light",
};

export default function Navbar({ theme, themes, onThemeChange }) {
  return (
    <div className="navbar sticky top-0 z-50 px-4 sm:px-8 py-3 glass-card border-b border-base-300/30 backdrop-blur-xl">
      {/* Logo */}
      <div className="navbar-start">
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #00e5cc, #7c3aed)" }}
          >
            <Satellite size={16} className="text-white" />
          </div>
          <span className="font-display font-bold text-lg tracking-tight text-base-content">
            Eco<span className="text-primary">Space</span>
          </span>
        </div>
      </div>

      {/* Centro */}
      <div className="navbar-center hidden md:flex">
        <span className="font-mono-custom text-xs text-base-content/30 tracking-widest uppercase">
          — Dashboard —
        </span>
      </div>

      {/* Selector de tema */}
      <div className="navbar-end gap-3">
        <div className="flex items-center gap-2 text-base-content/40">
          <Palette size={14} />
          <span className="text-xs font-mono-custom uppercase tracking-wider hidden sm:block">
            Tema
          </span>
        </div>
        <div className="dropdown dropdown-end">
          <label
            tabIndex={0}
            className="btn btn-sm btn-ghost border border-base-300/50 gap-2 font-mono-custom text-xs uppercase tracking-wider"
          >
            {THEME_LABELS[theme] || theme}
            <svg
              className="w-3 h-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </label>
          <ul
            tabIndex={0}
            className="dropdown-content menu p-2 shadow-2xl bg-base-200 border border-base-300/50 rounded-xl w-40 mt-2"
          >
            {themes.map((t) => (
              <li key={t}>
                <button
                  onClick={() => onThemeChange(t)}
                  className={`font-mono-custom text-xs uppercase tracking-wider rounded-lg ${
                    theme === t
                      ? "bg-primary/20 text-primary font-bold"
                      : "hover:bg-base-300/50"
                  }`}
                >
                  {t === theme && (
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  )}
                  {THEME_LABELS[t] || t}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}