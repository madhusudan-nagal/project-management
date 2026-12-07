import {
  IoFolder,
  IoClipboard,
  IoCheckmarkCircle,
  IoTime,
  IoPlay,
  IoWarning,
  IoBarChart,
  IoPieChart,
  IoFlash,
  IoAdd,
  IoPencil,
  IoSwapHorizontal,
  IoTrashOutline,
} from "react-icons/io5";
import { useSelector } from "react-redux";
import StatCard from "../components/StatCard";
import Panel, { ViewAll } from "../components/Panel";
import DoughnutChart from "../components/chart/DoughnutChart";
import BarChart from "../components/chart/BarChart";
import PageMessage from "../components/PageMessage";
import { useAppData } from "../hooks/useAppData";
import { useAuth } from "../hooks/useAuth";
import { dueLabel, timeAgo, todayString } from "../utils/dataHelpers";
import { selectProjects } from "../store/projectSlice";
import { selectTasks } from "../store/taskSlice";
import { selectActivity } from "../store/activitySlice";

// icon + colour for each kind of activity
const ACTIVITY_STYLE = {
  create: { icon: <IoAdd />, css: "bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300" },
  update: { icon: <IoPencil />, css: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300" },
  status: { icon: <IoSwapHorizontal />, css: "bg-green-100 text-green-600 dark:bg-green-500/15 dark:text-green-300" },
  delete: { icon: <IoTrashOutline />, css: "bg-red-100 text-red-600 dark:bg-red-500/15 dark:text-red-300" },
};

// badge colours for due dates
const BADGE_TONES = {
  danger: "bg-red-100 text-red-600 dark:bg-red-500/15 dark:text-red-300",
  muted: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
};

export default function DashboardPage() {
  const { loading, failed } = useAppData();
  const { user } = useAuth();

  // everything on this page is calculated from Redux data
  const projects = useSelector(selectProjects);
  const tasks = useSelector(selectTasks);
  const activity = useSelector(selectActivity);

  const today = todayString();

  // ---------- Counts ----------
  const totalTasks = tasks.length;
  const completed = tasks.filter((t) => t.status === "Completed").length;
  const inProgress = tasks.filter((t) => t.status === "In Progress").length;

  const pendingTasks = tasks
    .filter((t) => t.status !== "Completed")
    .sort((a, b) => (a.dueDate || "").localeCompare(b.dueDate || ""));

  const overdue = pendingTasks.filter(
    (t) => t.dueDate && t.dueDate < today,
  ).length;

  const overallPercent =
    totalTasks === 0 ? 0 : Math.round((completed / totalTasks) * 100);

  // ---------- Project-wise progress ----------
  const projectStats = projects.map((project) => {
    const own = tasks.filter((t) => String(t.projectId) === String(project.id));
    const done = own.filter((t) => t.status === "Completed").length;
    return {
      id: project.id,
      name: project.name,
      progress: own.length === 0 ? 0 : Math.round((done / own.length) * 100),
    };
  });

  // ---------- My Tasks: pending tasks assigned to the logged-in user ----------
  const myTasks = pendingTasks.filter((t) => t.assignedUserId === user?.id);

  // ---------- Recent activity: the latest entries from the activity slice ----------
  const recentActivities = activity.slice(0, 8);

  if (loading) return <PageMessage>Loading dashboard...</PageMessage>;
  if (failed) return <PageMessage error>Could not load data. Please refresh the page.</PageMessage>;

  return (
    <div className="flex flex-col gap-4 lg:h-full lg:min-h-0">
      {/* ---------- Row 1: stat cards ---------- */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 shrink-0">
        <StatCard
          label="Total Projects"
          value={projects.length}
          icon={<IoFolder />}
          tone="blue"
          to="/projects"
        />
        <StatCard
          label="Total Tasks"
          value={totalTasks}
          icon={<IoClipboard />}
          tone="indigo"
          to="/tasks"
        />
        <StatCard
          label="Completed"
          value={completed}
          icon={<IoCheckmarkCircle />}
          tone="green"
        />
        <StatCard
          label="Pending"
          value={pendingTasks.length}
          icon={<IoTime />}
          tone="amber"
        />
        <StatCard
          label="In Progress"
          value={inProgress}
          icon={<IoPlay />}
          tone="orange"
        />
        <StatCard
          label="Overdue"
          value={overdue}
          icon={<IoWarning />}
          tone="red"
        />
      </div>

      {/* ---------- Rows 2–3: 3 columns × 2 equal rows ---------- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 lg:grid-rows-2 gap-4 lg:flex-1 lg:min-h-0">
        {/* Project-wise progress (2 columns wide) */}
        <Panel
          title="Project-wise Progress"
          icon={<IoBarChart className="text-blue-600" />}
          action={<ViewAll to="/projects" />}
          className="lg:col-span-2"
        >
          {projectStats.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No projects yet
            </p>
          ) : (
            <div className="h-56 lg:h-auto lg:flex-1 lg:min-h-0">
              <BarChart
                labels={projectStats.map((p) => p.name)}
                values={projectStats.map((p) => p.progress)}
                max={100}
              />
            </div>
          )}
        </Panel>

        {/* Overall task completion */}
        <Panel
          title="Overall Task Completion"
          icon={<IoPieChart className="text-blue-600" />}
        >
          <div className="flex-1 min-h-0 flex items-center justify-center gap-6">
            <div className="h-36 w-36 shrink-0">
              <DoughnutChart
                labels={["Completed", "Remaining"]}
                values={[completed, totalTasks - completed]}
                colors={["#22c55e", "#e2e8f0"]}
                centerText={`${overallPercent}%`}
                showLegend={false}
              />
            </div>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
                Completed{" "}
                <span className="ml-auto pl-6 font-semibold">{completed}</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
                Remaining{" "}
                <span className="ml-auto pl-6 font-semibold">
                  {totalTasks - completed}
                </span>
              </li>
            </ul>
          </div>
        </Panel>

        {/* Recent activities (2 columns wide) */}
        <Panel
          title="Recent Activities"
          icon={<IoFlash className="text-blue-600" />}
          className="lg:col-span-2"
        >
          {recentActivities.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No activity yet. Changes to projects, tasks and the team will show up here.
            </p>
          ) : (
            <ul className="flex-1 min-h-0 overflow-auto space-y-3 pr-1">
              {recentActivities.map((a) => {
                const style = ACTIVITY_STYLE[a.type] || ACTIVITY_STYLE.update;
                return (
                  <li key={a.id} className="flex items-center gap-3 text-sm">
                    <span className={`grid place-items-center h-7 w-7 shrink-0 rounded-full ${style.css}`}>
                      {style.icon}
                    </span>
                    <span className="flex-1 truncate">{a.message}</span>
                    <span className="shrink-0 text-xs text-slate-500 dark:text-slate-400">
                      {timeAgo(a.createdAt)}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </Panel>

        {/* My tasks */}
        <Panel
          title={`My Tasks (${myTasks.length})`}
          icon={<IoCheckmarkCircle className="text-green-600" />}
          action={<ViewAll to="/tasks" />}
        >
          {myTasks.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No tasks assigned 🎉
            </p>
          ) : (
            <ul className="flex-1 min-h-0 overflow-auto divide-y divide-slate-200 dark:divide-slate-800">
              {myTasks.map((task) => {
                const due = dueLabel(task.dueDate);
                return (
                  <li
                    key={task.id}
                    className="flex items-center gap-3 py-2.5 text-sm"
                  >
                    <span className="h-5 w-5 shrink-0 rounded-full border-2 border-slate-300 dark:border-slate-600" />
                    <span className="flex-1 truncate">{task.title}</span>
                    <span
                      className={`shrink-0 px-2 py-0.5 rounded-md text-xs ${BADGE_TONES[due.tone]}`}
                    >
                      {due.text}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </Panel>
      </div>
    </div>
  );
}
