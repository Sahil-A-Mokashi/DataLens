import {
  Database,
  Search,
  LayoutDashboard,
  ShieldCheck,
  FileCheck2,
  Settings,
  CircleHelp,
  LogOut,
} from "lucide-react";

export default function Sidebar({ currentPage, logout, navigateToSection, setCurrentPage, user }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon datalens-brand-icon">
          <Database size={26} className="brand-database-mark" />
          <Search size={14} className="brand-lens-mark" />
        </div>

        <span>
          Data<span className="brand-light">Lens</span>
        </span>
      </div>

      <div className="workspace-label">WORKSPACE</div>

      <nav className="navigation" aria-label="Main navigation">
        <button
          type="button"
          className={`nav-item ${currentPage === "dashboard" ? "active" : ""}`}
          onClick={() => setCurrentPage("dashboard")}
        >
          <LayoutDashboard size={18} /> Dashboard
        </button>
        <button type="button" className="nav-item" onClick={() => navigateToSection("datasets")}>
          <Database size={18} /> Datasets
        </button>
        <button type="button" className="nav-item" onClick={() => navigateToSection("quality")}>
          <ShieldCheck size={18} /> Quality checks
        </button>
        <button
          type="button"
          className={`nav-item ${currentPage === "reports" ? "active" : ""}`}
          onClick={() => setCurrentPage("reports")}
        >
          <FileCheck2 size={18} /> Reports
        </button>
        <button
          type="button"
          className={`nav-item ${currentPage === "open-data" ? "active" : ""}`}
          onClick={() => setCurrentPage("open-data")}
        >
          <Database size={18} /> Open Data Explorer
        </button>
      </nav>

      <div className="sidebar-bottom">
        <button
          type="button"
          className={`nav-item ${currentPage === "settings" ? "active" : ""}`}
          onClick={() => setCurrentPage("settings")}
        >
          <Settings size={18} /> Settings
        </button>

        <button
          type="button"
          className={`nav-item ${currentPage === "help" ? "active" : ""}`}
          onClick={() => setCurrentPage("help")}
        >
          <CircleHelp size={18} /> Help & support
        </button>

        <div className="profile">
          <div className="avatar">{(user?.name || "U").slice(0, 1).toUpperCase()}</div>

          <div className="profile-info">
            <strong>{user?.name || "Workspace user"}</strong>
            <span>{user?.email || "Data analyst"}</span>
          </div>

          <button className="icon-button" onClick={logout} title="Sign out" aria-label="Sign out">
            <LogOut size={17} />
          </button>
        </div>
      </div>
    </aside>
  );
}
