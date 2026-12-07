// shared form classes (light + dark), used by every form
export const inputCss =
  "w-full h-11 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:scheme-dark";

export const textareaCss = inputCss.replace("h-11", "min-h-24 py-2.5 resize-y");

// text colour of the priority select, by value
export const PRIORITY_TEXT = {
  High: "text-red-600 dark:text-red-400",
  Medium: "text-amber-600 dark:text-amber-400",
  Low: "text-slate-700 dark:text-slate-300",
};

// background tint of the status select, by value
export const STATUS_TINT = {
  Completed: "bg-green-50 dark:bg-green-500/10",
  "In Progress": "bg-blue-50 dark:bg-blue-500/10",
  Active: "bg-blue-50 dark:bg-blue-500/10",
  "On Hold": "bg-amber-50 dark:bg-amber-500/10",
};
