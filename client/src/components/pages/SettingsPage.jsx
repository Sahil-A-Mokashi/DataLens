import { Sun, Moon } from "lucide-react";
import { API_URL } from "../../constants";

export default function SettingsPage({ currentPage, darkMode, setDarkMode, user }) {
  return (
    <>
      {currentPage === "settings" && (
        <section className="page-panel">
          <div className="page-title-block">
            <p className="eyebrow">PREFERENCES</p>
            <h1>Settings</h1>
            <p className="subtitle">
              Manage your DataLens workspace appearance and account details.
            </p>
          </div>
          <div className="panel settings-panel">
            <div className="settings-row">
              <div>
                <strong>Appearance</strong>
                <span>Choose a comfortable theme for your workspace.</span>
              </div>
              <button className="secondary-button" onClick={() => setDarkMode((value) => !value)}>
                {darkMode ? <Sun size={16} /> : <Moon size={16} />} Switch to{" "}
                {darkMode ? "light" : "dark"} mode
              </button>
            </div>
            <div className="settings-row">
              <div>
                <strong>Account</strong>
                <span>
                  {user?.name || "Workspace user"} · {user?.email || "No email available"}
                </span>
              </div>
              <span className="status-pill good">Signed in</span>
            </div>
            <div className="settings-row">
              <div>
                <strong>API connection</strong>
                <span>Backend endpoint: {API_URL}</span>
              </div>
              <span className="status-pill good">Configured</span>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
