import { useState } from "react";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { IoGridOutline, IoListOutline } from "react-icons/io5";
import Button from "../components/Button";
import SearchBar from "../components/SearchBar";
import FilterSelect from "../components/FilterSelect";
import Table from "../components/Table";
import ProjectForm from "../components/form/ProjectForm";
import DeletePopup from "../components/DeletePopup";
import ProjectCard from "../components/ProjectCard";
import PageMessage from "../components/PageMessage";
import { useAppData } from "../hooks/useAppData";
import { statusStyle, priorityStyle } from "../utils/badgeStyles";
import { PROJECT_STATUS, PRIORITY } from "../utils/constants";
import {
  createProjectThunk,
  updateProjectThunk,
  deleteProjectThunk,
  selectProjects,
} from "../store/projectSlice";
import { selectTasks } from "../store/taskSlice";
import { selectTeam } from "../store/teamSlice";

const columns = [
  { key: "name", title: "Project", width: "20%" },
  { key: "description", title: "Description", width: "28%" },
  { key: "startDate", title: "Start", width: "12%" },
  { key: "dueDate", title: "Due", width: "12%" },
  { key: "status", title: "Status", width: "13%", className: statusStyle },
  {
    key: "priority",
    title: "Priority",
    width: "12%",
    filterOptions: PRIORITY,
    render: (row) =>
      row.priority ? (
        <span className={priorityStyle(row.priority)}>{row.priority}</span>
      ) : (
        "—"
      ),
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
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, failed } = useAppData();

  // ----- data from Redux -----
  const projects = useSelector(selectProjects);
  const tasks = useSelector(selectTasks);
  const team = useSelector(selectTeam);

  // ----- local UI state -----
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [view, setView] = useState("cards");
  const [showForm, setShowForm] = useState(false);
  const [editProject, setEditProject] = useState(null);
  const [deleteProject, setDeleteProject] = useState(null);

  // % of a project's tasks that are completed
  const getProgress = (projectId) => {
    const own = tasks.filter((t) => t.projectId === projectId);
    if (own.length === 0) return 0;
    const done = own.filter((t) => t.status === "Completed").length;
    return Math.round((done / own.length) * 100);
  };

  // the member objects for a project's assignedUserIds
  const membersOf = (project) =>
    team.filter((m) => project.assignedUserIds?.includes(m.id));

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
    try {
      if (editProject) {
        await dispatch(
          updateProjectThunk({ ...editProject, ...values }),
        ).unwrap();
      } else {
        await dispatch(createProjectThunk(values)).unwrap();
      }
      setShowForm(false);
    } catch (err) {
      alert(err.message);
    }
  };

  // ----- DELETE (its tasks are deleted too, in taskSlice) -----
  const handleDelete = async () => {
    try {
      await dispatch(deleteProjectThunk(deleteProject.id)).unwrap();
      setDeleteProject(null);
    } catch (err) {
      alert(err.message);
    }
  };

  // search by name + filter by status
  const filteredProjects = projects.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      (!statusFilter || p.status === statusFilter),
  );

  if (loading) return <PageMessage>Loading projects...</PageMessage>;
  if (failed)
    return (
      <PageMessage error>
        Could not load data. Please refresh the page.
      </PageMessage>
    );

  return (
    <div className="flex flex-col gap-4">
      {/* ----- Toolbar: search + status filter + view switch + add ----- */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center flex-1">
          <SearchBar
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <FilterSelect
            label="Status"
            value={statusFilter}
            onChange={setStatusFilter}
            options={PROJECT_STATUS}
          />
        </div>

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
        <PageMessage>
          {search || statusFilter
            ? "No projects match your filters"
            : "No projects yet. Add your first project!"}
        </PageMessage>
      ) : view === "cards" ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              progress={getProgress(project.id)}
              members={membersOf(project)}
              onView={() => navigate(`/projects/${project.id}`)}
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
          members={team}
          onSave={handleSave}
          onClose={() => setShowForm(false)}
        />
      )}

      {deleteProject && (
        <DeletePopup
          message={`Delete "${deleteProject.name}" and all its tasks? This cannot be undone.`}
          onConfirm={handleDelete}
          onClose={() => setDeleteProject(null)}
        />
      )}
    </div>
  );
}
