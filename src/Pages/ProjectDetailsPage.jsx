import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { IoArrowBack, IoPencil, IoTrashOutline, IoAdd } from "react-icons/io5";
import Badge from "../components/Badge";
import Avatar from "../components/Avatar";
import Panel from "../components/Panel";
import PageMessage from "../components/PageMessage";
import ProjectForm from "../components/form/ProjectForm";
import TaskForm from "../components/form/TaskForm";
import TaskDetails from "../components/TaskDetails";
import DeletePopup from "../components/DeletePopup";
import { useAppData } from "../hooks/useAppData";
import { statusColor, priorityColor } from "../utils/badgeStyles";
import { updateProjectThunk, deleteProjectThunk, selectProjects } from "../store/projectSlice";
import {
  createTaskThunk,
  updateTaskThunk,
  changeTaskStatusThunk,
  deleteTaskThunk,
  selectTasks,
} from "../store/taskSlice";
import { selectTeam } from "../store/teamSlice";

const today = new Date().toLocaleDateString("en-CA");

// "2026-12-15" → "15 Dec 2026"
const formatDate = (date) =>
  date
    ? new Date(`${date.slice(0, 10)}T00:00:00`).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "—";

export default function ProjectDetailsPage() {
  const { id } = useParams(); // the ":id" part of /projects/:id
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading } = useAppData();

  const projects = useSelector(selectProjects);
  const tasks = useSelector(selectTasks);
  const team = useSelector(selectTeam);

  // which popup is open (ids, so we always show the latest data from Redux)
  const [editingProject, setEditingProject] = useState(false);
  const [deletingProject, setDeletingProject] = useState(false);
  const [taskFormId, setTaskFormId] = useState(null); // "new" | task id | null
  const [viewTaskId, setViewTaskId] = useState(null);
  const [deleteTaskId, setDeleteTaskId] = useState(null);

  const project = projects.find((p) => p.id === id);

  if (loading) return <PageMessage>Loading project...</PageMessage>;
  if (!project) {
    return (
      <PageMessage>
        Project not found. <Link to="/projects" className="text-blue-600 hover:underline">Back to projects</Link>
      </PageMessage>
    );
  }

  // ----- calculated from tasks (never stored) -----
  const projectTasks = tasks.filter((t) => t.projectId === project.id);
  const done = projectTasks.filter((t) => t.status === "Completed").length;
  const progress = projectTasks.length === 0 ? 0 : Math.round((done / projectTasks.length) * 100);
  const members = team.filter((m) => project.assignedUserIds?.includes(m.id));

  const getMemberName = (userId) => team.find((m) => m.id === userId)?.name || "Unassigned";

  const editTask = tasks.find((t) => t.id === taskFormId);
  const viewTask = tasks.find((t) => t.id === viewTaskId);
  const deleteTask = tasks.find((t) => t.id === deleteTaskId);

  // ----- project actions -----
  const saveProject = async (values) => {
    try {
      await dispatch(updateProjectThunk({ ...project, ...values })).unwrap();
      setEditingProject(false);
    } catch (err) {
      alert(err.message);
    }
  };

  const removeProject = async () => {
    try {
      await dispatch(deleteProjectThunk(project.id)).unwrap();
      navigate("/projects");
    } catch (err) {
      alert(err.message);
    }
  };

  // ----- task actions -----
  const saveTask = async (values) => {
    try {
      if (editTask) {
        await dispatch(updateTaskThunk({ ...editTask, ...values })).unwrap();
      } else {
        await dispatch(createTaskThunk(values)).unwrap();
      }
      setTaskFormId(null);
    } catch (err) {
      alert(err.message);
    }
  };

  const changeStatus = async (taskId, status) => {
    try {
      await dispatch(changeTaskStatusThunk({ id: taskId, status })).unwrap();
    } catch (err) {
      alert(err.message);
    }
  };

  const removeTask = async () => {
    try {
      await dispatch(deleteTaskThunk(deleteTaskId)).unwrap();
      setDeleteTaskId(null);
      setViewTaskId(null);
    } catch (err) {
      alert(err.message);
    }
  };

  const actionBtn =
    "flex items-center gap-1.5 h-10 px-4 rounded-xl text-sm font-medium border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800";

  return (
    <div className="flex flex-col gap-4">
      {/* ----- Header ----- */}
      <Link to="/projects" className="flex items-center gap-1 text-sm text-slate-500 hover:text-blue-600 w-fit">
        <IoArrowBack /> Back to projects
      </Link>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold">{project.name}</h2>
          <div className="flex flex-wrap gap-2 mt-2">
            <Badge text={project.status} className={statusColor(project.status)} />
            {project.priority && <Badge text={project.priority} className={priorityColor(project.priority)} />}
          </div>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => setEditingProject(true)} className={actionBtn}>
            <IoPencil /> Edit
          </button>
          <button type="button" onClick={() => setDeletingProject(true)}
            className={`${actionBtn} text-red-600 border-red-200 dark:border-red-500/30 hover:bg-red-50 dark:hover:bg-red-500/10`}>
            <IoTrashOutline /> Delete
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* ----- Overview ----- */}
        <Panel title="Overview" className="lg:col-span-2">
          <p className="text-sm text-slate-600 dark:text-slate-300">{project.description || "No description"}</p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4 text-sm">
            <div><p className="text-slate-500 dark:text-slate-400">Start</p><p className="font-medium">{formatDate(project.startDate)}</p></div>
            <div><p className="text-slate-500 dark:text-slate-400">Due</p><p className="font-medium">{formatDate(project.dueDate)}</p></div>
            <div><p className="text-slate-500 dark:text-slate-400">Created</p><p className="font-medium">{formatDate(project.createdAt)}</p></div>
          </div>

          <div className="mt-4">
            <div className="flex justify-between text-sm mb-1.5">
              <span className="text-slate-500 dark:text-slate-400">{done} of {projectTasks.length} tasks completed</span>
              <span className="font-bold">{progress}%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
              <div className="h-full rounded-full bg-blue-600" style={{ width: `${progress}%` }} />
            </div>
          </div>
        </Panel>

        {/* ----- Members ----- */}
        <Panel title={`Team (${members.length})`}>
          {members.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">No members assigned. Edit the project to add some.</p>
          ) : (
            <ul className="space-y-3">
              {members.map((m) => (
                <li key={m.id}>
                  <Link to={`/team/${m.id}`} className="flex items-center gap-3 hover:text-blue-600">
                    <Avatar src={m.avatar} name={m.name} className="h-9 w-9 text-xs" />
                    <span className="min-w-0">
                      <span className="block text-sm font-medium truncate">{m.name}</span>
                      <span className="block text-xs text-slate-500 dark:text-slate-400 truncate">{m.role}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>

      {/* ----- Tasks of this project ----- */}
      <Panel
        title={`Tasks (${projectTasks.length})`}
        action={
          <button type="button" onClick={() => setTaskFormId("new")}
            className="flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline">
            <IoAdd /> Add Task
          </button>
        }
      >
        {projectTasks.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">No tasks in this project yet.</p>
        ) : (
          <ul className="divide-y divide-slate-200 dark:divide-slate-800">
            {projectTasks.map((task) => {
              const overdue = task.status !== "Completed" && task.dueDate && task.dueDate < today;
              return (
                <li key={task.id}>
                  <button type="button" onClick={() => setViewTaskId(task.id)}
                    className="w-full flex flex-wrap items-center gap-3 py-3 text-left text-sm hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-lg px-2">
                    <span className="flex-1 min-w-40 font-medium truncate">{task.title}</span>
                    <span className="text-slate-500 dark:text-slate-400">{getMemberName(task.assignedUserId)}</span>
                    <span className={overdue ? "text-red-600 dark:text-red-400 font-medium" : "text-slate-500 dark:text-slate-400"}>
                      {formatDate(task.dueDate)}
                    </span>
                    <Badge text={task.status} className={statusColor(task.status)} />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </Panel>

      {/* ----- Popups ----- */}
      {editingProject && (
        <ProjectForm project={project} members={team} onSave={saveProject} onClose={() => setEditingProject(false)} />
      )}

      {deletingProject && (
        <DeletePopup
          message={`Delete "${project.name}" and all its tasks? This cannot be undone.`}
          onConfirm={removeProject}
          onClose={() => setDeletingProject(false)}
        />
      )}

      {taskFormId && (
        <TaskForm
          task={editTask}
          projects={projects}
          members={team}
          defaultProjectId={project.id}
          onSave={saveTask}
          onClose={() => setTaskFormId(null)}
        />
      )}

      {viewTask && !taskFormId && !deleteTaskId && (
        <TaskDetails
          task={viewTask}
          projectName={project.name}
          assigneeName={getMemberName(viewTask.assignedUserId)}
          onStatusChange={changeStatus}
          onEdit={(task) => setTaskFormId(task.id)}
          onDelete={(task) => setDeleteTaskId(task.id)}
          onClose={() => setViewTaskId(null)}
        />
      )}

      {deleteTask && (
        <DeletePopup name={deleteTask.title} onConfirm={removeTask} onClose={() => setDeleteTaskId(null)} />
      )}
    </div>
  );
}
