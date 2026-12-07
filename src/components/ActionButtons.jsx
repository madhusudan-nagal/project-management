import { IoEyeOutline, IoCreateOutline, IoTrashOutline } from "react-icons/io5";

const btn = "p-1.5 rounded-lg text-lg transition-colors";
const normal = `${btn} text-slate-500 dark:text-slate-400 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white`;
const danger = `${btn} text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10`;

// same View / Edit / Delete icons everywhere (cards, Kanban, table)
// any button whose handler is missing is simply not shown
export default function ActionButtons({ onView, onEdit, onDelete }) {
  return (
    <div className="flex items-center gap-1 shrink-0">
      {onView && (
        <button
          type="button"
          onClick={onView}
          aria-label="View"
          title="View"
          className={normal}
        >
          <IoEyeOutline />
        </button>
      )}
      {onEdit && (
        <button
          type="button"
          onClick={onEdit}
          aria-label="Edit"
          title="Edit"
          className={normal}
        >
          <IoCreateOutline />
        </button>
      )}
      {onDelete && (
        <button
          type="button"
          onClick={onDelete}
          aria-label="Delete"
          title="Delete"
          className={danger}
        >
          <IoTrashOutline />
        </button>
      )}
    </div>
  );
}
