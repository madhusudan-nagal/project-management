// a small dropdown used in page toolbars
// options: ["Active", ...] or [{ value: "U001", label: "Priya" }, ...]
export default function FilterSelect({ label, value, onChange, options, allLabel = "All" }) {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="h-10 px-3 rounded-xl text-sm border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:scheme-dark"
    >
      <option value="">
        {label}: {allLabel}
      </option>
      {options.map((option) => {
        const item = typeof option === "string" ? { value: option, label: option } : option;
        return (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        );
      })}
    </select>
  );
}
