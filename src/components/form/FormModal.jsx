import { IoClose, IoSaveOutline } from "react-icons/io5";

export default function FormModal({
  title,
  subtitle,
  icon,
  submitLabel = "Save",
  onSubmit,
  onClose,
  children,
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg max-h-[90vh] flex flex-col rounded-2xl shadow-xl overflow-hidden bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800"
      >
        {/* Header */}
        <header className="flex items-start gap-4 p-5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40">
          <span className="grid place-items-center h-12 w-12 shrink-0 rounded-xl text-2xl bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300">
            {icon}
          </span>
          <div className="flex-1 min-w-0">
            <h2 className="text-lg font-semibold">{title}</h2>
            {subtitle && (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-2 rounded-full text-xl text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700"
          >
            <IoClose />
          </button>
        </header>

        {/* Body (scrolls if the form is tall) */}
        <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
          {children}
        </div>

        {/* Footer */}
        <footer className="flex justify-end gap-2 p-4 border-t border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="flex items-center gap-1.5 h-10 px-4 rounded-xl text-sm font-medium border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <IoClose /> Cancel
          </button>
          <button
            type="submit"
            className="flex items-center gap-1.5 h-10 px-5 rounded-xl text-sm font-medium bg-blue-600 text-white hover:bg-blue-700"
          >
            <IoSaveOutline /> {submitLabel}
          </button>
        </footer>
      </form>
    </div>
  );
}
