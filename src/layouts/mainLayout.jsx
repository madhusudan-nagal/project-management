import {
  IoBarChart,
  IoBarChartOutline,
  IoFolder,
  IoFolderOutline,
  IoFileTrayFull,
  IoFileTrayFullOutline,
  IoPeople,
  IoPeopleOutline,
  IoSettings,
  IoSettingsOutline,
  IoLayers,
  IoMoon,
  IoSunny,
  IoLogOutOutline,
} from "react-icons/io5";
import { Link, NavLink, Outlet } from "react-router";
import Avatar from "../components/Avatar";
import { useTheme } from "../hooks/useTheme";
import { surface, raised, textMain } from "../utils/styles";

import { useAuth } from "../hooks/useAuth";

const links = [
  {
    to: "/",
    label: "Dashboard",
    Filled: IoBarChart,
    Outline: IoBarChartOutline,
  },
  {
    to: "/projects",
    label: "Projects",
    Filled: IoFolder,
    Outline: IoFolderOutline,
  },
  {
    to: "/tasks",
    label: "Tasks",
    Filled: IoFileTrayFull,
    Outline: IoFileTrayFullOutline,
  },
  { to: "/team", label: "Team", Filled: IoPeople, Outline: IoPeopleOutline },
  {
    to: "/settings",
    label: "Settings",
    Filled: IoSettings,
    Outline: IoSettingsOutline,
  },
];

const activeCss = "bg-blue-600 text-white shadow-md";
const baseCss =
  "group relative flex items-center justify-center h-10 w-10 rounded-xl text-xl transition-all active:scale-90";

const inactiveCss =
  "text-slate-500 dark:text-slate-400 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white";

const labelCss = `hidden md:block absolute left-full ml-4 z-10 -translate-x-12 opacity-0 pointer-events-none whitespace-nowrap rounded-xl p-3 text-sm shadow-md transition-all group-hover:opacity-100 group-hover:translate-x-0 ${surface} ${textMain}`;

const linkClass = ({ isActive }) =>
  `${baseCss} ${isActive ? activeCss : inactiveCss}`;
export default function MainLayout() {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  return (
    <div className="h-screen flex flex-col gap-2 p-3 sm:p-4 md:p-6 bg-slate-100 dark:bg-slate-950 overflow-hidden">
      {/* Top navbar */}
      <nav
        className={`flex items-center justify-between gap-4 p-3 md:p-4 rounded-2xl ${surface}`}
      >
        {/* LEFT: logo + title */}
        <h1
          className={`flex items-center gap-2 text-lg md:text-xl font-bold ${textMain}`}
        >
          <IoLayers className="text-3xl md:text-4xl text-blue-600" />
          <span className="hidden sm:inline">
            Project Management Application
          </span>
        </h1>

        {/* RIGHT: theme toggle + user + logout, grouped together */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className={`p-2 rounded-full text-xl transition-colors ${raised} ${textMain} hover:bg-slate-200 dark:hover:bg-slate-700`}
          >
            {theme === "dark" ? <IoSunny /> : <IoMoon />}
          </button>

          <div className="hidden sm:block text-right">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              {user?.name}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {user?.role}
            </p>
          </div>

          {/* avatar opens Settings (profile) */}
          <Link to="/settings" aria-label="Open settings">
            <Avatar
              src={user?.avatar}
              name={user?.name}
              className="h-9 w-9 text-xs ring-2 ring-slate-200 dark:ring-slate-700"
            />
          </Link>

          <button
            type="button"
            onClick={logout}
            aria-label="Log out"
            className="p-2 rounded-full text-xl text-slate-500 hover:text-red-600 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <IoLogOutOutline />
          </button>
        </div>
      </nav>

      <div className="flex-1 min-h-0 flex flex-col md:flex-row gap-2">
        {/* Sidebar */}
        <aside
          className={`relative z-20 shrink-0 flex justify-around p-2 rounded-2xl md:w-16 md:flex-col md:justify-start md:items-center md:gap-3 md:py-4 ${surface}`}
        >
          {links.map((link) => {
            const Icon = theme === "dark" ? link.Filled : link.Outline;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={linkClass}
              >
                <Icon />
                <span className={labelCss}>{link.label}</span>
              </NavLink>
            );
          })}
        </aside>

        {/* Page content */}
        <main
          className={`flex-1 min-w-0 min-h-0 p-3 md:p-4 rounded-2xl overflow-auto ${surface} ${textMain}`}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
