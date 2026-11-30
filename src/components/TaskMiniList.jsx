import { Link } from "react-router";

// "2026-11-20" → "20 Nov"
const formatDate = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });

export default function TaskMiniList({
  tasks,
  getProjectName,
  emptyText,
  danger = false,
}) {
  if (tasks.length === 0) {
    return (
      <p className="text-sm text-slate-500 dark:text-slate-400">{emptyText}</p>
    );
  }

  return (
    <>
      <ul className="flex-1 min-h-0 overflow-auto divide-y divide-slate-200 dark:divide-slate-800">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="flex items-center justify-between gap-3 py-2 text-sm"
          >
            <div className="min-w-0">
              <p className="font-medium truncate">{task.title}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {getProjectName(task.projectId)}
              </p>
            </div>
            <span
              className={`shrink-0 text-xs font-medium ${
                danger
                  ? "text-red-600 dark:text-red-400"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              {task.dueDate ? formatDate(task.dueDate) : "No date"}
            </span>
          </li>
        ))}
      </ul>

      <Link
        to="/tasks"
        className="self-end text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline"
      >
        View all →
      </Link>
    </>
  );
}
