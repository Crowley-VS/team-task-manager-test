import React, { useEffect, useState } from "react";

interface Task {
  id: string;
  title: string;
  status: "open" | "in_progress" | "done";
  priority: number;
  labels: string[];
  due_date?: string;
}

interface Props {
  projectId: string;
}

export function TaskList({ projectId }: Props) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/v1/tasks?project_id=${projectId}`)
      .then((r) => {
        if (!r.ok) throw new Error("failed to load tasks");
        return r.json();
      })
      .then((data: Task[]) => setTasks(data))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [projectId]);

  if (loading) return <div className="task-list__loading">Loading…</div>;
  if (error) return <div className="task-list__error">{error}</div>;

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li key={task.id} className={`task-list__item task-list__item--${task.status}`}>
          <span className="task-list__title">{task.title}</span>
          <span className="task-list__status">{task.status}</span>
          {task.labels.map((label) => (
            <span key={label} className="task-list__label">{label}</span>
          ))}
          {task.due_date && (
            <span className="task-list__due">{new Date(task.due_date).toLocaleDateString()}</span>
          )}
        </li>
      ))}
      {tasks.length === 0 && <li className="task-list__empty">No tasks yet.</li>}
    </ul>
  );
}
