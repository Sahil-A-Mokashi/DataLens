import { CheckCircle2, AlertCircle } from "lucide-react";

export default function ActivityTray({ activityTasks }) {
  return (
    <>
      {activityTasks.length > 0 && (
        <aside className="activity-tray" aria-live="polite" aria-label="Recent task activity">
          <div className="activity-tray-heading">
            <strong>Recent activity</strong>
            <span>Last {activityTasks.length} tasks</span>
          </div>
          <div className="activity-task-list">
            {activityTasks.map((task) => (
              <div className="activity-task" key={task.id}>
                <div className="activity-task-top">
                  <span className="activity-task-label" title={task.label}>
                    {task.label}
                  </span>
                  {task.status === "complete" ? (
                    <span className="activity-task-done">
                      <CheckCircle2 size={15} /> Done
                    </span>
                  ) : task.status === "error" ? (
                    <span className="activity-task-error">
                      <AlertCircle size={15} /> Failed
                    </span>
                  ) : (
                    <span className="activity-task-percent">{task.progress}%</span>
                  )}
                </div>
                {task.status === "running" && (
                  <div className="activity-progress-track">
                    <div style={{ width: `${task.progress}%` }} />
                  </div>
                )}
                {task.status === "error" && task.errorLabel && <small className="activity-error-detail">{task.errorLabel}</small>}
              </div>
            ))}
          </div>
        </aside>
      )}
    </>
  );
}
