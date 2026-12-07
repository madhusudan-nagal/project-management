import KanbanCard from "./KanbanCard";
import { TASK_STATUS } from "../../utils/constants";

// dot colour for each column
const COLUMN_DOT = {
  "To Do": "bg-slate-400",
  "In Progress": "bg-blue-500",
  Completed: "bg-green-500",
};

export default function KanbanBoard({ tasks, getProjectName, getMemberName, onView, onEdit, onDelete, onStatusChange }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
      {TASK_STATUS.map((status) => {
        // tasks in this column (unknown statuses go into "To Do")
        const columnTasks = tasks.filter(
          (t) => t.status === status || (status === "To Do" && !TASK_STATUS.includes(t.status)),
        );

        return (
          <section
            key={status}
            className="flex flex-col gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800"
          >
            {/* Column header */}
            <header className="flex items-center justify-between px-1">
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <span className={`h-2.5 w-2.5 rounded-full ${COLUMN_DOT[status]}`} />
                {status}
              </h3>
              <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                {columnTasks.length}
              </span>
            </header>

            {/* Cards (or an empty placeholder) */}
            {columnTasks.length === 0 ? (
              <p className="py-8 text-center text-xs text-slate-400 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700">
                No tasks
              </p>
            ) : (
              columnTasks.map((task) => (
                <KanbanCard
                  key={task.id}
                  task={task}
                  projectName={getProjectName(task.projectId)}
                  assigneeName={getMemberName(task.assignedUserId)}
                  onView={onView}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  onStatusChange={onStatusChange}
                />
              ))
            )}
          </section>
        );
      })}
    </div>
  );
}
