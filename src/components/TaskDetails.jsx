import { IoClose, IoPencil, IoTrashOutline } from "react-icons/io5";
import Badge from "./Badge";
import { statusColor, priorityColor } from "../utils/badgeStyles";
import { TASK_STATUS } from "../utils/constants";
import { inputCss } from "../utils/formStyles";

const today = new Date().toLocaleDateString("en-CA");

// "2026-12-15" → "15 Dec 2026"
const formatDate = (date) =>
  date
    ? new Date(`${date.slice(0, 10)}T00:00:00`).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "—";

// one label + value row
function Row({ label, children }) {
  return (
    <div className="flex items-start justify-between gap-4 py-2 border-b border-slate-100 dark:border-slate-800 text-sm">
      <span className="text-slate-500 dark:text-slate-400">{label}</span>
      <span className="text-right font-medium">{children}</span>
    </div>
  );
}

// a popup showing everything about one task
export default function TaskDetails({ task, projectName, assigneeName, onStatusChange, onEdit, onDelete, onClose }) {
  const isOverdue = task.status !== "Completed" && task.dueDate && task.dueDate < today;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto flex flex-col gap-4 p-5 rounded-2xl shadow-xl bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800">
        <header className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-lg font-semibold">{task.title}</h2>
            <div className="flex gap-2 mt-2">
              <Badge text={task.status} className={statusColor(task.status)} />
              <Badge text={task.priority} className={priorityColor(task.priority)} />
            </div>
          </div>
          <button type="button" onClick={onClose} aria-label="Close"
            className="p-2 rounded-full text-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
            <IoClose />
          </button>
        </header>

        <p className="text-sm text-slate-600 dark:text-slate-300 whitespace-pre-line">
          {task.description || "No description"}
        </p>

        <div>
          <Row label="Project">{projectName}</Row>
          <Row label="Assigned to">{assigneeName}</Row>
          <Row label="Due date">
            <span className={isOverdue ? "text-red-600 dark:text-red-400" : ""}>
              {formatDate(task.dueDate)}
              {isOverdue && " · Overdue"}
            </span>
          </Row>
          <Row label="Created">{formatDate(task.createdAt)}</Row>
        </div>

        {/* quick status change */}
        <label className="flex flex-col gap-1.5 text-sm font-medium text-slate-700 dark:text-slate-300">
          Change status
          <select className={inputCss} value={task.status} onChange={(e) => onStatusChange(task.id, e.target.value)}>
            {TASK_STATUS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>

        <footer className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={() => onDelete(task)}
            className="flex items-center gap-1.5 h-10 px-4 rounded-xl text-sm font-medium text-red-600 border border-red-200 dark:border-red-500/30 hover:bg-red-50 dark:hover:bg-red-500/10">
            <IoTrashOutline /> Delete
          </button>
          <button type="button" onClick={() => onEdit(task)}
            className="flex items-center gap-1.5 h-10 px-5 rounded-xl text-sm font-medium bg-blue-600 text-white hover:bg-blue-700">
            <IoPencil /> Edit
          </button>
        </footer>
      </div>
    </div>
  );
}
