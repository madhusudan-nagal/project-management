import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { IoAlbumsOutline, IoListOutline, IoCloseCircleOutline } from "react-icons/io5";
import Button from "../components/Button";
import SearchBar from "../components/SearchBar";
import FilterSelect from "../components/FilterSelect";
import Table from "../components/Table";
import TaskForm from "../components/form/TaskForm";
import TaskDetails from "../components/TaskDetails";
import KanbanBoard from "../components/kanban/KanbanBoard";
import DeletePopup from "../components/DeletePopup";
import PageMessage from "../components/PageMessage";
import { useAppData } from "../hooks/useAppData";
import { statusStyle, priorityStyle } from "../utils/badgeStyles";
import { TASK_STATUS, PRIORITY, PRIORITY_RANK } from "../utils/constants";
import { selectProjects } from "../store/projectSlice";
import { selectTeam } from "../store/teamSlice";
import { selectPreferences } from "../store/preferencesSlice";
import {
  createTaskThunk,
  updateTaskThunk,
  changeTaskStatusThunk,
  deleteTaskThunk,
  selectTasks,
} from "../store/taskSlice";

const today = new Date().toLocaleDateString("en-CA");

const switchBtn = (active) =>
  `flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm ${
    active
      ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
      : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
  }`;

const SORT_OPTIONS = [
  { value: "dueDate", label: "Due date (soonest)" },
  { value: "priority", label: "Priority (highest)" },
];

export default function TasksPage() {
  const dispatch = useDispatch();
  const { loading, failed } = useAppData();

  // ----- data from Redux -----
  const tasks = useSelector(selectTasks);
  const projects = useSelector(selectProjects);
  const team = useSelector(selectTeam);
  const { defaultTaskView } = useSelector(selectPreferences);

  // ----- local UI state -----
  const [view, setView] = useState(defaultTaskView); // starts with the Settings choice
  const [searchInput, setSearchInput] = useState(""); // what the user is typing
  const [search, setSearch] = useState(""); // the debounced value used for filtering
  const [projectFilter, setProjectFilter] = useState("");
  const [memberFilter, setMemberFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [sortBy, setSortBy] = useState("");

  // popups store task IDS, so they always show the latest task from Redux
  const [formTaskId, setFormTaskId] = useState(null); // "new" | id | null
  const [viewTaskId, setViewTaskId] = useState(null);
  const [deleteTaskId, setDeleteTaskId] = useState(null);

  // ----- debounced search: filter 300ms after the user STOPS typing -----
  const timerRef = useRef(null); // keeps the timeout id between renders
  useEffect(() => {
    timerRef.current = setTimeout(() => setSearch(searchInput), 300);
    return () => clearTimeout(timerRef.current); // cancel if they type again
  }, [searchInput]);

  // ----- id → name lookups (rebuilt only when projects/team change) -----
  const projectNames = useMemo(
    () => Object.fromEntries(projects.map((p) => [p.id, p.name])),
    [projects],
  );
  const memberNames = useMemo(
    () => Object.fromEntries(team.map((m) => [m.id, m.name])),
    [team],
  );
  const getProjectName = useCallback((id) => projectNames[id] || "Unknown project", [projectNames]);
  const getMemberName = useCallback((id) => memberNames[id] || "Unassigned", [memberNames]);

  // ----- filter + sort (recalculated only when tasks or a filter change) -----
  const visibleTasks = useMemo(() => {
    const list = tasks.filter(
      (t) =>
        t.title.toLowerCase().includes(search.toLowerCase()) &&
        (!projectFilter || t.projectId === projectFilter) &&
        (!memberFilter || t.assignedUserId === memberFilter) &&
        (!statusFilter || t.status === statusFilter) &&
        (!priorityFilter || t.priority === priorityFilter),
    );

    if (sortBy === "dueDate") {
      list.sort((a, b) => (a.dueDate || "9999").localeCompare(b.dueDate || "9999"));
    }
    if (sortBy === "priority") {
      list.sort((a, b) => (PRIORITY_RANK[b.priority] || 0) - (PRIORITY_RANK[a.priority] || 0));
    }
    return list;
  }, [tasks, search, projectFilter, memberFilter, statusFilter, priorityFilter, sortBy]);

  // rows for the table (names added for display only, never saved)
  const tableRows = useMemo(
    () =>
      visibleTasks.map((t) => ({
        ...t,
        projectName: getProjectName(t.projectId),
        assigneeName: getMemberName(t.assignedUserId),
      })),
    [visibleTasks, getProjectName, getMemberName],
  );

  // ----- handlers passed to the memoised Kanban cards (useCallback keeps them the same) -----
  const openView = useCallback((task) => setViewTaskId(task.id), []);
  const openEdit = useCallback((task) => setFormTaskId(task.id), []);
  const askDelete = useCallback((task) => setDeleteTaskId(task.id), []);

  const handleStatusChange = useCallback(
    async (id, status) => {
      try {
        await dispatch(changeTaskStatusThunk({ id, status })).unwrap();
      } catch (err) {
        alert(err.message);
      }
    },
    [dispatch],
  );

  // ----- CREATE + UPDATE -----
  const editTask = tasks.find((t) => t.id === formTaskId);

  const handleSave = async (values) => {
    try {
      if (editTask) {
        await dispatch(updateTaskThunk({ ...editTask, ...values })).unwrap();
      } else {
        await dispatch(createTaskThunk(values)).unwrap();
      }
      setFormTaskId(null);
    } catch (err) {
      alert(err.message);
    }
  };

  // ----- DELETE -----
  const deleteTask = tasks.find((t) => t.id === deleteTaskId);

  const handleDelete = async () => {
    try {
      await dispatch(deleteTaskThunk(deleteTaskId)).unwrap();
      setDeleteTaskId(null);
      setViewTaskId(null);
    } catch (err) {
      alert(err.message);
    }
  };

  const viewTask = tasks.find((t) => t.id === viewTaskId);

  const hasFilters = searchInput || projectFilter || memberFilter || statusFilter || priorityFilter || sortBy;
  const clearFilters = () => {
    setSearchInput("");
    setProjectFilter("");
    setMemberFilter("");
    setStatusFilter("");
    setPriorityFilter("");
    setSortBy("");
  };

  const columns = [
    { key: "title", title: "Task", width: "22%" },
    { key: "projectName", title: "Project", width: "17%" },
    { key: "assigneeName", title: "Assigned to", width: "15%" },
    {
      key: "dueDate",
      title: "Due date",
      width: "13%",
      // overdue dates in red
      render: (row) => (
        <span className={row.status !== "Completed" && row.dueDate < today ? "text-red-600 dark:text-red-400 font-medium" : ""}>
          {row.dueDate}
        </span>
      ),
    },
    { key: "status", title: "Status", width: "14%", className: statusStyle },
    { key: "priority", title: "Priority", width: "11%", className: priorityStyle },
  ];

  if (loading) return <PageMessage>Loading tasks...</PageMessage>;
  if (failed) return <PageMessage error>Could not load data. Please refresh the page.</PageMessage>;

  return (
    <div className="flex flex-col gap-4">
      {/* ----- Toolbar row 1: search + view + add ----- */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar value={searchInput} onChange={(e) => setSearchInput(e.target.value)} />

        <div className="flex items-center justify-between gap-2 sm:justify-end">
          <div className="flex gap-1 p-1 rounded-xl border border-slate-300 dark:border-slate-700">
            <button type="button" onClick={() => setView("kanban")} className={switchBtn(view === "kanban")}>
              <IoAlbumsOutline /> <span className="hidden sm:inline">Kanban</span>
            </button>
            <button type="button" onClick={() => setView("table")} className={switchBtn(view === "table")}>
              <IoListOutline /> <span className="hidden sm:inline">Table</span>
            </button>
          </div>

          <Button iconType="add" label="Add Task" onClick={() => setFormTaskId("new")} />
        </div>
      </div>

      {/* ----- Toolbar row 2: filters + sort ----- */}
      <div className="flex flex-wrap items-center gap-2">
        <FilterSelect label="Project" value={projectFilter} onChange={setProjectFilter}
          options={projects.map((p) => ({ value: p.id, label: p.name }))} />
        <FilterSelect label="Member" value={memberFilter} onChange={setMemberFilter}
          options={team.map((m) => ({ value: m.id, label: m.name }))} />
        <FilterSelect label="Status" value={statusFilter} onChange={setStatusFilter} options={TASK_STATUS} />
        <FilterSelect label="Priority" value={priorityFilter} onChange={setPriorityFilter} options={PRIORITY} />
        <FilterSelect label="Sort" allLabel="None" value={sortBy} onChange={setSortBy} options={SORT_OPTIONS} />

        {hasFilters && (
          <button type="button" onClick={clearFilters}
            className="flex items-center gap-1 h-10 px-3 rounded-xl text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
            <IoCloseCircleOutline /> Clear
          </button>
        )}

        <span className="ml-auto text-sm text-slate-500 dark:text-slate-400">
          {visibleTasks.length} of {tasks.length} tasks
        </span>
      </div>

      {/* ----- Kanban OR Table ----- */}
      {view === "kanban" ? (
        <KanbanBoard
          tasks={visibleTasks}
          getProjectName={getProjectName}
          getMemberName={getMemberName}
          onView={openView}
          onEdit={openEdit}
          onDelete={askDelete}
          onStatusChange={handleStatusChange}
        />
      ) : tableRows.length === 0 ? (
        <PageMessage>{hasFilters ? "No tasks match your filters" : "No tasks yet. Add your first task!"}</PageMessage>
      ) : (
        <Table data={tableRows} columns={columns} onEdit={openEdit} onDelete={askDelete} />
      )}

      {/* ----- Popups ----- */}
      {formTaskId && (
        <TaskForm
          task={editTask}
          projects={projects}
          members={team}
          onSave={handleSave}
          onClose={() => setFormTaskId(null)}
        />
      )}

      {viewTask && !formTaskId && !deleteTaskId && (
        <TaskDetails
          task={viewTask}
          projectName={getProjectName(viewTask.projectId)}
          assigneeName={getMemberName(viewTask.assignedUserId)}
          onStatusChange={handleStatusChange}
          onEdit={openEdit}
          onDelete={askDelete}
          onClose={() => setViewTaskId(null)}
        />
      )}

      {deleteTask && (
        <DeletePopup name={deleteTask.title} onConfirm={handleDelete} onClose={() => setDeleteTaskId(null)} />
      )}
    </div>
  );
}
