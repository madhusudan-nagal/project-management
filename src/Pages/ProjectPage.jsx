import Button from "../components/Button";
import SearchBar from "../components/SearchBar";
import Table from "../components/Table";
import ProjectForm from "../components/form/ProjectForm";
import DeletePopup from "../components/DeletePopup";
import ProjectCard from "../components/ProjectCard";
import {
  statusStyle,
  priorityStyle,
  STATUS,
  PRIORITY,
} from "../utils/badgeStyles";
import { IoGridOutline, IoListOutline } from "react-icons/io5";
import { getData, sendData } from "../utils/api";
import { useState, useEffect } from "react";

const columns = [
  { key: "name", title: "Project", width: "20%" },
  { key: "description", title: "Description", width: "30%" },
  { key: "dueDate", title: "Due date", width: "15%" },
  {
    key: "status",
    title: "Status",
    width: "15%",
    className: statusStyle,
    filterOptions: STATUS,
  },
  {
    key: "priority",
    title: "Priority",
    width: "12%",
    className: priorityStyle,
    filterOptions: PRIORITY,
  },
];

// style for the Cards / Table switch buttons
const switchBtn = (active) =>
  `flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm ${
    active
      ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
      : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
  }`;

export default function ProjectPage() {
  // ----- state (all hooks inside the component) -----
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [view, setView] = useState("cards");
  const [showForm, setShowForm] = useState(false);
  const [editProject, setEditProject] = useState(null);
  const [deleteProject, setDeleteProject] = useState(null);

  // ----- READ: projects + tasks (tasks are needed for progress) -----
  const loadProjects = () => {
    getData("projects").then(setProjects);
    getData("tasks").then(setTasks);
  };

  useEffect(() => {
    loadProjects();
  }, []);

  // % of a project's tasks that are completed
  const getProgress = (projectId) => {
    const own = tasks.filter((t) => String(t.projectId) === String(projectId));
    if (own.length === 0) return 0;
    const done = own.filter((t) => t.status === "Completed").length;
    return Math.round((done / own.length) * 100);
  };

  // ----- open the form -----
  const openAdd = () => {
    setEditProject(null);
    setShowForm(true);
  };

  const openEdit = (project) => {
    setEditProject(project);
    setShowForm(true);
  };

  // ----- CREATE + UPDATE -----
  const handleSave = async (values) => {
    if (editProject) {
      await sendData(`projects/${editProject.id}`, "PATCH", values);
    } else {
      await sendData("projects", "POST", values);
    }
    setShowForm(false);
    loadProjects();
  };

  // ----- DELETE -----
  const handleDelete = async () => {
    await sendData(`projects/${deleteProject.id}`, "DELETE");
    setDeleteProject(null);
    loadProjects();
  };

  const filteredProjects = projects.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  );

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

          <Button iconType="add" label="Add Project" onClick={openAdd} />
        </div>
      </div>

      {/* ----- Cards OR Table ----- */}
      {filteredProjects.length === 0 ? (
        <p className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
          {search
            ? "No projects match your search"
            : "No projects yet. Add your first project!"}
        </p>
      ) : view === "cards" ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              progress={getProgress(project.id)}
              onEdit={() => openEdit(project)}
              onDelete={() => setDeleteProject(project)}
            />
          ))}
        </div>
      ) : (
        <Table
          data={filteredProjects}
          columns={columns}
          onEdit={openEdit}
          onDelete={setDeleteProject}
        />
      )}

      {/* ----- Popups ----- */}
      {showForm && (
        <ProjectForm
          project={editProject}
          onSave={handleSave}
          onClose={() => setShowForm(false)}
        />
      )}

      {deleteProject && (
        <DeletePopup
          name={deleteProject.name}
          onConfirm={handleDelete}
          onClose={() => setDeleteProject(null)}
        />
      )}
    </div>
  );
}
