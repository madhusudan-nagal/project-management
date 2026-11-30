import { IoSearch } from "react-icons/io5";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full sm:w-1/2 md:w-1/3">
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder="Search..."
        className="w-full h-10 pl-4 pr-10 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <IoSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-lg text-slate-400 pointer-events-none" />
    </div>
  );
}
