import { memo } from "react";
import {
  IoCalendarOutline,
  IoFolderOutline,
  IoPersonOutline,
  IoPencil,
  IoTrashOutline,
  IoChevronBack,
  IoChevronForward,
} from "react-icons/io5";
import Badge from "../Badge";
import { TASK_STATUS } from "../../utils/constants";
import { priorityColor } from "../../utils/badgeStyles";

const today = new Date().toLocaleDateString("en-CA");

// "2026-12-15" → "Dec 15"
const formatDate = (date) =>
  date
    ? new Date(`${date}T00:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric" })
    : "No date";

const iconBtn =
  "p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30 disabled:hover:bg-transparent disabled:cursor-not-allowed";

// React.memo: this card re-renders ONLY when its own props change
// (works because the page passes the same task objects and useCallback functions)
function KanbanCard({ task, projectName, assigneeName, onView, onEdit, onDelete, onStatusChange }) {
  // where this task sits in the column order (unknown statuses count as "To Do")
  const index = Math.max(TASK_STATUS.indexOf(task.status), 0);
  const prevStatus = TASK_STATUS[index - 1]; // undefined in the first column
  const nextStatus = TASK_STATUS[index + 1]; // undefined in the last column

  const isOverdue = task.status !== "Completed" && task.dueDate && task.dueDate < today;

  return (
    <article
      className={`flex flex-col gap-2 p-3 rounded-xl bg-white dark:bg-slate-900 border shadow-sm transition-shadow hover:shadow-md ${
        isOverdue ? "border-red-300 dark:border-red-500/40" : "border-slate-200 dark:border-slate-800"
      }`}
    >
      {/* Title (opens details) + priority */}
      <div className="flex items-start justify-between gap-2">
        <button
          type="button"
          onClick={() => onView(task)}
          className="text-left text-sm font-semibold line-clamp-2 hover:text-blue-600 dark:hover:text-blue-400"
        >
          {task.title}
        </button>
        {task.priority && <Badge text={task.priority} className={priorityColor(task.priority)} />}
      </div>

      {/* Project */}
      <p className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 truncate">
        <IoFolderOutline className="shrink-0" />
        {projectName}
      </p>

      {/* Due date + assignee */}
      <div className="flex items-center justify-between gap-2 text-xs">
        <span
          className={`flex items-center gap-1 whitespace-nowrap ${
            isOverdue ? "text-red-600 dark:text-red-400 font-medium" : "text-slate-500 dark:text-slate-400"
          }`}
        >
          <IoCalendarOutline />
          {formatDate(task.dueDate)}
          {isOverdue && " · Overdue"}
        </span>
        <span className="flex items-center gap-1 min-w-0 text-slate-500 dark:text-slate-400">
          <IoPersonOutline className="shrink-0" />
          <span className="truncate">{assigneeName}</span>
        </span>
      </div>

      {/* Actions: move left/right + edit/delete */}
      <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
        <div className="flex gap-1">
          <button type="button" onClick={() => onStatusChange(task.id, prevStatus)} disabled={!prevStatus}
            title={prevStatus ? `Move to ${prevStatus}` : undefined} aria-label="Move to previous column" className={iconBtn}>
            <IoChevronBack />
          </button>
          <button type="button" onClick={() => onStatusChange(task.id, nextStatus)} disabled={!nextStatus}
            title={nextStatus ? `Move to ${nextStatus}` : undefined} aria-label="Move to next column" className={iconBtn}>
            <IoChevronForward />
          </button>
        </div>

        <div className="flex gap-1">
          <button type="button" onClick={() => onEdit(task)} aria-label="Edit task" className={iconBtn}>
            <IoPencil />
          </button>
          <button type="button" onClick={() => onDelete(task)} aria-label="Delete task"
            className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10">
            <IoTrashOutline />
          </button>
        </div>
      </div>
    </article>
  );
}

export default memo(KanbanCard);
