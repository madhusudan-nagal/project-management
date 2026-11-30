import {
  IoCalendarOutline,
  IoPencil,
  IoTrashOutline,
  IoEllipsisHorizontal,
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
  Active: "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300",
  "On Hold":
    "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
};
const DEFAULT_STATUS =
  "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300";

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
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {text}
    </span>
  );
}

export default function ProjectCard({
  project,
  progress,
  onEdit,
  onDelete,
  onView,
}) {
  return (
    <article className="flex flex-col gap-4 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm transition-shadow hover:shadow-md">
      {/* Title + priority */}
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold truncate">{project.name}</h3>
        {project.priority && (
          <Badge
            text={project.priority}
            className={PRIORITY_BADGE[project.priority] || PRIORITY_BADGE.Low}
          />
        )}
      </div>

      {/* Description */}
      <p className="-mt-2 text-sm text-slate-500 dark:text-slate-400 line-clamp-2">
        {project.description || "No description"}
      </p>

      {/* Progress */}
      <div className="flex flex-col gap-1.5">
        <span className="self-end text-sm font-bold">{progress}%</span>
        <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
          <div
            className="h-full rounded-full bg-blue-600"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Footer: date + status + actions */}
      <div className="flex items-center gap-3 mt-auto">
        <span className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-300 whitespace-nowrap">
          <IoCalendarOutline />
          {formatDate(project.dueDate)}
        </span>

        <Badge
          text={project.status}
          className={STATUS_BADGE[project.status] || DEFAULT_STATUS}
        />

        <div className="flex items-center gap-1 ml-auto">
          <button
            type="button"
            onClick={onEdit}
            aria-label="Edit project"
            className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <IoPencil />
          </button>
          <button
            type="button"
            onClick={onDelete}
            aria-label="Delete project"
            className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
          >
            <IoTrashOutline />
          </button>
          {onView && (
            <button
              type="button"
              onClick={onView}
              aria-label="More details"
              className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <IoEllipsisHorizontal />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
