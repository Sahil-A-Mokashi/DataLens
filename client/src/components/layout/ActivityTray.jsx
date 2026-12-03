import { useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Database, Search, X } from "lucide-react";

const AUTO_COLLAPSE_MS = 2500;

/** Floating task dock: a small DataLens logo that expands into a task list. */
export default function ActivityTray({ activityTasks }) {
  const [open, setOpen] = useState(false);
  const runningCount = activityTasks.filter((task) => task.status === "running").length;
  const prevRunning = useRef(0);

  // Expand when work starts; collapse shortly after everything finishes.
  useEffect(() => {
    let timer;
    if (runningCount > prevRunning.current) setOpen(true);
    else if (runningCount === 0 && prevRunning.current > 0) timer = setTimeout(() => setOpen(false), AUTO_COLLAPSE_MS);
    prevRunning.current = runningCount;
    return () => clearTimeout(timer);
  }, [runningCount]);

  if (!open) {
    return (
      <button type="button" className="task-dock-fab" onClick={() => setOpen(true)} aria-label="Open recent activity" title="Recent activity">
        <Database size={18} />
        <Search size={9} className="task-dock-lens" />
        {runningCount > 0 && <span className="task-dock-badge">{runningCount}</span>}
      </button>
    );
  }

  return (
    <aside className="task-dock" aria-live="polite" aria-label="Recent task activity">
      <div className="task-dock-head">
        <strong>Recent activity</strong>
        <button type="button" onClick={() => setOpen(false)} aria-label="Collapse activity panel">
          <X size={14} />
        </button>
      </div>
      {activityTasks.length === 0 && <p className="task-dock-empty">No tasks here.</p>}
      {activityTasks.map((task) => (
        <div className="task-dock-item" key={task.id}>
          <div className="task-dock-row">
            <span title={task.label}>{task.label}</span>
            {task.status === "complete" && <CheckCircle2 size={14} className="ok" />}
            {task.status === "error" && <AlertCircle size={14} className="bad" />}
            {task.status === "running" && <em>{task.progress}%</em>}
          </div>
          {task.status === "running" && (
            <div className="task-dock-track">
              <div style={{ width: `${task.progress}%` }} />
            </div>
          )}
          {task.status === "error" && task.errorLabel && <small>{task.errorLabel}</small>}
        </div>
      ))}
    </aside>
  );
}
