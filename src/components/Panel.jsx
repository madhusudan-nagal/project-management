import { Link } from "react-router";
import { IoArrowForward } from "react-icons/io5";

export function ViewAll({ to }) {
  return (
    <Link
      to={to}
      className="flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
    >
      View All <IoArrowForward />
    </Link>
  );
}

export default function Panel({
  title,
  icon,
  action,
  className = "",
  children,
}) {
  return (
    <section
      className={`flex flex-col gap-4 p-4 min-h-0 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm ${className}`}
    >
      <header className="flex items-center justify-between gap-2 shrink-0">
        <h3 className="flex items-center gap-2 font-semibold">
          {icon && <span className="text-lg">{icon}</span>}
          {title}
        </h3>
        {action}
      </header>

      <div className="flex-1 min-h-0 flex flex-col">{children}</div>
    </section>
  );
}
