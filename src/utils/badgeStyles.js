import { PRIORITY } from "./constants";

export { PRIORITY };

// colours for every status (projects, tasks and members), light + dark
const STATUS_COLORS = {
  Completed: "bg-green-50 text-green-700 dark:bg-green-500/15 dark:text-green-300",
  "In Progress": "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300",
  Active: "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300",
  "On Hold": "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
  "To Do": "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
  Inactive: "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400",
};
const DEFAULT_STATUS = "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300";

const PRIORITY_COLORS = {
  High: "bg-red-50 text-red-600 dark:bg-red-500/15 dark:text-red-300",
  Medium: "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
  Low: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
};

// colour classes only (for the <Badge> component)
export const statusColor = (value) => STATUS_COLORS[value] || DEFAULT_STATUS;
export const priorityColor = (value) => PRIORITY_COLORS[value] || PRIORITY_COLORS.Low;

// full pill classes (for the Table's className option)
const pill = "inline-block px-3 py-1 rounded-full text-xs font-medium ";
export const statusStyle = (value) => pill + statusColor(value);
export const priorityStyle = (value) => pill + priorityColor(value);
