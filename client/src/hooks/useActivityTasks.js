export default function useActivityTasks({ setActivityTasks }) {
  function startActivityTask(label) {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setActivityTasks((previous) =>
      [{ id, label, progress: 8, status: "running" }, ...previous].slice(0, 5),
    );
    return id;
  }

  function updateActivityTask(id, progress, label) {
    setActivityTasks((previous) =>
      previous.map((task) =>
        task.id === id
          ? {
              ...task,
              progress: Math.max(task.progress, Math.min(95, progress)),
              ...(label ? { label } : {}),
            }
          : task,
      ),
    );
  }

  function finishActivityTask(id, success = true, errorLabel = "") {
    setActivityTasks((previous) =>
      previous
        .map((task) =>
          task.id === id
            ? {
                ...task,
                progress: success ? 100 : task.progress,
                status: success ? "complete" : "error",
                errorLabel,
              }
            : task,
        )
        .slice(0, 5),
    );
  }

  return { finishActivityTask, startActivityTask, updateActivityTask };
}
