// a centred message for loading / error / not-found states
export default function PageMessage({ children, error = false }) {
  return (
    <p
      className={`py-16 text-center text-sm ${
        error ? "text-red-600 dark:text-red-400" : "text-slate-500 dark:text-slate-400"
      }`}
    >
      {children}
    </p>
  );
}
