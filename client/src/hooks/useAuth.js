import { API_URL } from "../constants";

export default function useAuth({
  authForm,
  authMode,
  setAuthForm,
  setAuthLoading,
  setCleaningPreview,
  setCurrentPage,
  setDatasets,
  setError,
  setMessage,
  setMissingCellsPage,
  setSelectedDataset,
  setSelectedVersion,
  setToken,
  setUser,
  setVersions,
}) {
  async function handleAuth(event) {
    event.preventDefault();

    setAuthLoading(true);
    setError("");

    try {
      const endpoint = authMode === "login" ? "/api/auth/login" : "/api/auth/register";

      const body =
        authMode === "login"
          ? {
              email: authForm.email,
              password: authForm.password,
            }
          : authForm;

      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Authentication failed");
      }

      sessionStorage.setItem("datalens_token", data.token);
      sessionStorage.setItem("datalens_user", JSON.stringify(data.user));

      setToken(data.token);
      setUser(data.user);

      setAuthForm({
        name: "",
        email: "",
        password: "",
      });

      setMessage("Welcome to DataLens.");
    } catch (err) {
      setError(err.message);
    } finally {
      setAuthLoading(false);
    }
  }

  function logout() {
    sessionStorage.removeItem("datalens_token");
    sessionStorage.removeItem("datalens_user");

    setToken("");
    setUser(null);
    setDatasets([]);
    setSelectedDataset(null);
    setCleaningPreview(null);
    setMissingCellsPage(1);
    setVersions([]);
    setSelectedVersion(null);
    setCurrentPage("dashboard");

    setMessage("");
    setError("");
  }

  return { handleAuth, logout };
}
