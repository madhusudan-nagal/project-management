import { Link } from "react-router";

// icon circle colours (full class names, so Tailwind includes them)
const TONES = {
  blue: "bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300",
  indigo:
    "bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300",
  green: "bg-green-100 text-green-600 dark:bg-green-500/15 dark:text-green-300",
  amber: "bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300",
  orange:
    "bg-orange-100 text-orange-500 dark:bg-orange-500/15 dark:text-orange-300",
  red: "bg-red-100 text-red-600 dark:bg-red-500/15 dark:text-red-300",
};

export default function StatCard({ label, value, icon, tone = "blue", to }) {
  const content = (
    <div className="h-full flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm transition-all hover:shadow-md">
      <span
        className={`grid place-items-center h-12 w-12 shrink-0 rounded-full text-xl ${TONES[tone]}`}
      >
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-sm text-slate-600 dark:text-slate-400 truncate">
          {label}
        </p>
        <p className="text-2xl font-bold leading-tight">{value}</p>
      </div>
    </div>
  );

  return to ? <Link to={to}>{content}</Link> : content;
}
