import {
  IoCalendarOutline,
  IoFolderOutline,
  IoPersonOutline,
  IoPencil,
  IoTrashOutline,
} from "react-icons/io5";

// badge colours (full class names, so Tailwind includes them)
const PRIORITY_BADGE = {
  High: "bg-red-50 text-red-600 dark:bg-red-500/15 dark:text-red-300",
  Medium: "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300",
  Low: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
};

const STATUS_BADGE = {
  Completed:
    "bg-green-50 text-green-700 dark:bg-green-500/15 dark:text-green-300",
  "In Progress":
    "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300",
};
const DEFAULT_STATUS =
  "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300";

const today = new Date().toLocaleDateString("en-CA");

// "2026-12-15" → "Dec 15, 2026"
const formatDate = (date) =>
  date
    ? new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "No date";

// a small pill with a coloured dot
function Badge({ text, className }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {text}
    </span>
  );
}

export default function TaskCard({ task, projectName, onEdit, onDelete }) {
  // overdue = not completed AND due date before today
  const isOverdue =
    task.status !== "Completed" && task.dueDate && task.dueDate < today;

  return (
    <article
      className={`flex flex-col gap-3 p-5 rounded-2xl bg-white dark:bg-slate-900 border shadow-sm transition-shadow hover:shadow-md ${
        isOverdue
          ? "border-red-300 dark:border-red-500/40"
          : "border-slate-200 dark:border-slate-800"
      }`}
    >
      {/* Title + priority */}
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold truncate">{task.title}</h3>
        {task.priority && (
          <Badge
            text={task.priority}
            className={PRIORITY_BADGE[task.priority] || PRIORITY_BADGE.Low}
          />
        )}
      </div>

      {/* Project */}
      <p className="-mt-1 flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 truncate">
        <IoFolderOutline className="shrink-0" />
        {projectName}
      </p>

      {/* Assignee */}
      <p className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-300 truncate">
        <IoPersonOutline className="shrink-0" />
        {task.assignee || "Unassigned"}
      </p>

      {/* Footer: date + status + actions */}
      <div className="flex items-center gap-3 mt-auto pt-1">
        <span
          className={`flex items-center gap-1.5 text-sm whitespace-nowrap ${
            isOverdue
              ? "text-red-600 dark:text-red-400 font-medium"
              : "text-slate-600 dark:text-slate-300"
          }`}
        >
          <IoCalendarOutline />
          {formatDate(task.dueDate)}
        </span>

        <Badge
          text={task.status}
          className={STATUS_BADGE[task.status] || DEFAULT_STATUS}
        />

        <div className="flex items-center gap-1 ml-auto">
          <button
            type="button"
            onClick={onEdit}
            aria-label="Edit task"
            className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <IoPencil />
          </button>
          <button
            type="button"
            onClick={onDelete}
            aria-label="Delete task"
            className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
          >
            <IoTrashOutline />
          </button>
        </div>
      </div>
    </article>
  );
}
