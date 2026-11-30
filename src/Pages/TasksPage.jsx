import Button from "../components/Button";
import SearchBar from "../components/SearchBar";
import Table from "../components/Table";
import TaskForm from "../components/form/TaskForm";
import TaskCard from "../components/TaskCard";
import DeletePopup from "../components/DeletePopup";
import { statusStyle, priorityStyle, PRIORITY } from "../utils/badgeStyles";
import { TASK_STATUS } from "../utils/constants";
import { IoGridOutline, IoListOutline } from "react-icons/io5";
import { getData, sendData } from "../utils/api";
import { useState, useEffect } from "react";

// style for the Cards / Table switch buttons
const switchBtn = (active) =>
  `flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm ${
    active
      ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
      : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
  }`;

export default function TasksPage() {
  // ----- state (all hooks inside the component) -----
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState("");
  const [view, setView] = useState("cards");
  const [showForm, setShowForm] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [deleteTask, setDeleteTask] = useState(null);

  // ----- READ: tasks + projects (projects are needed for names and the dropdown) -----
  const loadData = () => {
    getData("tasks").then(setTasks);
    getData("projects").then(setProjects);
  };

  useEffect(() => {
    loadData();
  }, []);

  const getProjectName = (id) =>
    projects.find((p) => String(p.id) === String(id))?.name ||
    "Unknown project";

  // ----- open the form -----
  const openAdd = () => {
    setEditTask(null);
    setShowForm(true);
  };

  const openEdit = (task) => {
    setEditTask(task);
    setShowForm(true);
  };

  // ----- CREATE + UPDATE -----
  const handleSave = async (values) => {
    if (editTask) {
      await sendData(`tasks/${editTask.id}`, "PATCH", values);
    } else {
      await sendData("tasks", "POST", values);
    }
    setShowForm(false);
    loadData();
  };

  // ----- DELETE -----
  const handleDelete = async () => {
    await sendData(`tasks/${deleteTask.id}`, "DELETE");
    setDeleteTask(null);
    loadData();
  };

  // search by title, and add the project name for display (it is never saved)
  const filteredTasks = tasks
    .filter((t) => t.title.toLowerCase().includes(search.toLowerCase()))
    .map((t) => ({ ...t, projectName: getProjectName(t.projectId) }));

  const columns = [
    { key: "title", title: "Task", width: "22%" },
    { key: "projectName", title: "Project", width: "18%" },
    { key: "dueDate", title: "Due date", width: "14%" },
    { key: "assignee", title: "Assignee", width: "14%" },
    {
      key: "status",
      title: "Status",
      width: "16%",
      className: statusStyle,
      filterOptions: TASK_STATUS,
    },
    {
      key: "priority",
      title: "Priority",
      width: "12%",
      className: priorityStyle,
      filterOptions: PRIORITY,
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      {/* ----- Toolbar: search + view switch + add ----- */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar value={search} onChange={(e) => setSearch(e.target.value)} />

        <div className="flex items-center justify-between gap-2 sm:justify-end">
          <div className="flex gap-1 p-1 rounded-xl border border-slate-300 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setView("cards")}
              className={switchBtn(view === "cards")}
            >
              <IoGridOutline /> <span className="hidden sm:inline">Cards</span>
            </button>
            <button
              type="button"
              onClick={() => setView("table")}
              className={switchBtn(view === "table")}
            >
              <IoListOutline /> <span className="hidden sm:inline">Table</span>
            </button>
          </div>

          <Button iconType="add" label="Add Task" onClick={openAdd} />
        </div>
      </div>

      {/* ----- Cards OR Table ----- */}
      {filteredTasks.length === 0 ? (
        <p className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
          {search
            ? "No tasks match your search"
            : "No tasks yet. Add your first task!"}
        </p>
      ) : view === "cards" ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              projectName={task.projectName}
              onEdit={() => openEdit(task)}
              onDelete={() => setDeleteTask(task)}
            />
          ))}
        </div>
      ) : (
        <Table
          data={filteredTasks}
          columns={columns}
          onEdit={openEdit}
          onDelete={setDeleteTask}
        />
      )}

      {/* ----- Popups ----- */}
      {showForm && (
        <TaskForm
          task={editTask}
          projects={projects}
          onSave={handleSave}
          onClose={() => setShowForm(false)}
        />
      )}

      {deleteTask && (
        <DeletePopup
          name={deleteTask.title}
          onConfirm={handleDelete}
          onClose={() => setDeleteTask(null)}
        />
      )}
    </div>
  );
}
