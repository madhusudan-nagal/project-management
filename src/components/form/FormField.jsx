export default function FormField({
  label,
  icon,
  required = false,
  hint,
  children,
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
        {icon && (
          <span className="text-blue-600 dark:text-blue-400">{icon}</span>
        )}
        {label}
        {required && <span className="text-red-500">*</span>}
      </span>
      {children}
      {hint && <span className="self-end text-xs text-slate-400">{hint}</span>}
    </label>
  );
}
