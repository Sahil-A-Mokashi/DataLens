import { useState } from "react";

export default function useAuthState() {
  const [token, setToken] = useState(() => sessionStorage.getItem("datalens_token") || "");

  const [user, setUser] = useState(() =>
    JSON.parse(sessionStorage.getItem("datalens_user") || "null"),
  );

  const [authMode, setAuthMode] = useState("login");

  const [authForm, setAuthForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [authLoading, setAuthLoading] = useState(false);

  return {
    authForm,
    authLoading,
    authMode,
    setAuthForm,
    setAuthLoading,
    setAuthMode,
    setToken,
    setUser,
    token,
    user,
  };
}
