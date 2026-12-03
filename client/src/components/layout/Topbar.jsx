import { Sun, Moon } from "lucide-react";

export default function Topbar({ darkMode, setDarkMode, user }) {
  return (
    <header className="topbar">
      <div className="breadcrumb">
        Workspace <span>/</span> Overview
      </div>

      <div className="topbar-right">
        <button
          type="button"
          className="theme-toggle"
          onClick={() => setDarkMode((value) => !value)}
          aria-label={`Switch to ${darkMode ? "light" : "dark"} mode`}
          title={`Switch to ${darkMode ? "light" : "dark"} mode`}
        >
          {darkMode ? <Sun size={17} /> : <Moon size={17} />}
          <span>{darkMode ? "Light" : "Dark"}</span>
        </button>
        <span className="system-status">
          <span className="status-dot" />
          API connected
        </span>

        <div className="avatar small">{(user?.name || "U").slice(0, 1).toUpperCase()}</div>
      </div>
    </header>
  );
}
