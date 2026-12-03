import { useState, useEffect, useRef } from "react";

export default function useUiState() {
  const [error, setError] = useState("");

  const [message, setMessage] = useState("");

  const [activityTasks, setActivityTasks] = useState([]);

  const [schemaMismatchPages, setSchemaMismatchPages] = useState({});

  const [currentPage, setCurrentPage] = useState("dashboard");

  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("datalens_theme") === "dark");

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? "dark" : "light";
    localStorage.setItem("datalens_theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  function navigateToSection(sectionId) {
    setCurrentPage("dashboard");
    window.setTimeout(
      () =>
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        }),
      50,
    );
  }

  const cleaningPanelRef = useRef(null);

  return {
    activityTasks,
    cleaningPanelRef,
    currentPage,
    darkMode,
    error,
    message,
    navigateToSection,
    schemaMismatchPages,
    setActivityTasks,
    setCurrentPage,
    setDarkMode,
    setError,
    setMessage,
    setSchemaMismatchPages,
  };
}
