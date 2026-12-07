import {
  IoCalendarOutline
} from "react-icons/io5";
import Badge from "./Badge";
import Avatar from "./Avatar";
import { statusColor, priorityColor } from "../utils/badgeStyles";
import ActionButtons from "./ActionButtons";
// "2026-12-15" → "Dec 15, 2026"
const formatDate = (date) =>
  date
    ? new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "No date";

export default function ProjectCard({
  project,
  progress,
  members = [],
  onEdit,
  onDelete,
  onView,
}) {
  return (
    <article className="flex flex-col gap-4 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm transition-shadow hover:shadow-md">
      {/* Title + priority */}
      <div className="flex items-start justify-between gap-3">
        <button
          type="button"
          onClick={onView}
          className="text-left text-lg font-semibold truncate hover:text-blue-600 dark:hover:text-blue-400"
        >
          {project.name}
        </button>
        {project.priority && (
          <Badge
            text={project.priority}
            className={priorityColor(project.priority)}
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

      {/* Team members (overlapping avatars) */}
      <div className="flex items-center gap-2">
        <div className="flex -space-x-2">
          {members.slice(0, 4).map((m) => (
            <Avatar
              key={m.id}
              src={m.avatar}
              name={m.name}
              className="h-7 w-7 text-[10px] ring-2 ring-white dark:ring-slate-900"
            />
          ))}
        </div>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {members.length === 0 ? "No members" : `${members.length} member(s)`}
        </span>
      </div>

      {/* Footer: date + status (wrap on small screens) + actions */}
      <div className="flex items-center justify-between gap-3 mt-auto">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <span className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-300 whitespace-nowrap">
            <IoCalendarOutline />
            {formatDate(project.dueDate)}
          </span>
          <Badge
            text={project.status}
            className={statusColor(project.status)}
          />
        </div>

        <ActionButtons onView={onView} onEdit={onEdit} onDelete={onDelete} />
      </div>
    </article>
  );
}
