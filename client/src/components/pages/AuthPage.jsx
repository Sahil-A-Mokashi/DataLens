import { Database, Search, AlertCircle } from "lucide-react";

export default function AuthPage({ authForm, authLoading, authMode, error, handleAuth, setAuthForm, setAuthMode, setError }) {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="brand auth-brand">
          <div className="brand-icon datalens-brand-icon">
            <Database size={26} className="brand-database-mark" />
            <Search size={14} className="brand-lens-mark" />
          </div>
          <span>
            Data<span className="brand-light">Lens</span>
          </span>
        </div>

        <p className="eyebrow">DATA QUALITY PLATFORM</p>

        <h1>{authMode === "login" ? "Welcome back" : "Create your account"}</h1>

        <p className="subtitle">
          {authMode === "login" ? "Sign in to profile, analyse and improve your data quality." : "Create your workspace and start building better-quality datasets."}
        </p>

        {error && (
          <div className="error-message">
            <AlertCircle size={17} />
            {error}
          </div>
        )}

        <form onSubmit={handleAuth} className="auth-form">
          {authMode === "register" && (
            <label>
              Full name
              <input
                required
                minLength={2}
                value={authForm.name}
                onChange={(event) =>
                  setAuthForm({
                    ...authForm,
                    name: event.target.value,
                  })
                }
                placeholder="Your name"
              />
            </label>
          )}

          <label>
            Email address
            <input
              type="email"
              required
              value={authForm.email}
              onChange={(event) =>
                setAuthForm({
                  ...authForm,
                  email: event.target.value,
                })
              }
              placeholder="you@example.com"
            />
          </label>

          <label>
            Password
            <input
              type="password"
              required
              minLength={8}
              value={authForm.password}
              onChange={(event) =>
                setAuthForm({
                  ...authForm,
                  password: event.target.value,
                })
              }
              placeholder="At least 8 characters"
            />
          </label>

          <button className="primary-button auth-submit" disabled={authLoading}>
            {authLoading ? "Please wait..." : authMode === "login" ? "Sign in" : "Create account"}
          </button>
        </form>

        <p className="auth-switch">
          {authMode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
          <button
            className="text-button"
            onClick={() => {
              setAuthMode(authMode === "login" ? "register" : "login");
              setError("");
            }}
          >
            {authMode === "login" ? "Register" : "Sign in"}
          </button>
        </p>
      </div>
    </div>
  );
}
