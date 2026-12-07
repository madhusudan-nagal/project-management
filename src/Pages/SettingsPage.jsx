import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { IoSunnyOutline, IoMoonOutline, IoAlbumsOutline, IoListOutline, IoPencil } from "react-icons/io5";
import Panel from "../components/Panel";
import Avatar from "../components/Avatar";
import MemberForm from "../components/form/MemberForm";
import { useAuth } from "../hooks/useAuth";
import { useTheme } from "../hooks/useTheme";
import { updateMemberThunk } from "../store/teamSlice";
import { selectPreferences, setDefaultTaskView, toggleNotification } from "../store/preferencesSlice";

const NOTIFICATION_OPTIONS = [
  { key: "taskAssigned", label: "Task assigned to me", hint: "When someone gives you a new task" },
  { key: "statusChanges", label: "Status changes", hint: "When a task in your projects moves column" },
  { key: "dueReminders", label: "Due date reminders", hint: "A day before a task is due" },
];

// a two/three-way choice shown as buttons
function Choice({ active, onClick, icon, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-2 px-4 h-11 rounded-xl text-sm font-medium border transition-colors ${
        active
          ? "border-blue-600 bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300"
          : "border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
      }`}
    >
      {icon} {label}
    </button>
  );
}

// an on/off switch
function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${checked ? "bg-blue-600" : "bg-slate-300 dark:bg-slate-600"}`}
    >
      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${checked ? "left-5.5" : "left-0.5"}`} />
    </button>
  );
}

export default function SettingsPage() {
  const dispatch = useDispatch();
  const { user } = useAuth();
  const { theme, setTheme } = useTheme();
  const preferences = useSelector(selectPreferences);
  const [editingProfile, setEditingProfile] = useState(false);

  const saveProfile = async (values) => {
    try {
      await dispatch(updateMemberThunk({ ...user, ...values })).unwrap();
      setEditingProfile(false);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="flex flex-col gap-4 max-w-3xl">
      <div>
        <h2 className="text-2xl font-bold">Settings</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Changes are saved automatically.</p>
      </div>

      {/* ----- Profile ----- */}
      <Panel
        title="Profile"
        action={
          <button type="button" onClick={() => setEditingProfile(true)}
            className="flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline">
            <IoPencil /> Edit
          </button>
        }
      >
        <div className="flex items-center gap-4">
          <Avatar src={user?.avatar} name={user?.name} className="h-16 w-16 text-xl" />
          <div>
            <p className="text-lg font-semibold">{user?.name}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">{user?.role}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">{user?.email}</p>
          </div>
        </div>
      </Panel>

      {/* ----- Appearance (ThemeContext) ----- */}
      <Panel title="Appearance">
        <div className="flex flex-wrap gap-2">
          <Choice active={theme === "light"} onClick={() => setTheme("light")} icon={<IoSunnyOutline />} label="Light" />
          <Choice active={theme === "dark"} onClick={() => setTheme("dark")} icon={<IoMoonOutline />} label="Dark" />
        </div>
      </Panel>

      {/* ----- Default task view (Redux preferences) ----- */}
      <Panel title="Default task view">
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">How the Tasks page opens.</p>
        <div className="flex flex-wrap gap-2">
          <Choice active={preferences.defaultTaskView === "kanban"} onClick={() => dispatch(setDefaultTaskView("kanban"))}
            icon={<IoAlbumsOutline />} label="Kanban" />
          <Choice active={preferences.defaultTaskView === "table"} onClick={() => dispatch(setDefaultTaskView("table"))}
            icon={<IoListOutline />} label="List" />
        </div>
      </Panel>

      {/* ----- Notifications (Redux preferences) ----- */}
      <Panel title="Notifications">
        <ul className="divide-y divide-slate-200 dark:divide-slate-800">
          {NOTIFICATION_OPTIONS.map((option) => (
            <li key={option.key} className="flex items-center justify-between gap-4 py-3">
              <div>
                <p className="text-sm font-medium">{option.label}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{option.hint}</p>
              </div>
              <Toggle
                label={option.label}
                checked={preferences.notifications[option.key]}
                onChange={() => dispatch(toggleNotification(option.key))}
              />
            </li>
          ))}
        </ul>
      </Panel>

      {editingProfile && (
        <MemberForm
          member={user}
          title="Edit Profile"
          showStatus={false}
          onSave={saveProfile}
          onClose={() => setEditingProfile(false)}
        />
      )}
    </div>
  );
}
