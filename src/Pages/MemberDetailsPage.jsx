import { useState } from "react";
import { Link, useParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { IoArrowBack, IoMailOutline, IoPencil, IoFolder, IoClipboard, IoCheckmarkCircle, IoWarning } from "react-icons/io5";
import Avatar from "../components/Avatar";
import Badge from "../components/Badge";
import Panel from "../components/Panel";
import StatCard from "../components/StatCard";
import PageMessage from "../components/PageMessage";
import MemberForm from "../components/form/MemberForm";
import { useAppData } from "../hooks/useAppData";
import { statusColor } from "../utils/badgeStyles";
import { updateMemberThunk, selectTeam } from "../store/teamSlice";
import { selectProjects } from "../store/projectSlice";
import { selectTasks } from "../store/taskSlice";

const today = new Date().toLocaleDateString("en-CA");

export default function MemberDetailsPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { loading } = useAppData();

  const team = useSelector(selectTeam);
  const projects = useSelector(selectProjects);
  const tasks = useSelector(selectTasks);
  const [editing, setEditing] = useState(false);

  const member = team.find((m) => m.id === id);

  if (loading) return <PageMessage>Loading member...</PageMessage>;
  if (!member) {
    return (
      <PageMessage>
        Member not found. <Link to="/team" className="text-blue-600 hover:underline">Back to team</Link>
      </PageMessage>
    );
  }

  // everything below is calculated from Redux data
  const memberProjects = projects.filter((p) => p.assignedUserIds?.includes(member.id));
  const memberTasks = tasks.filter((t) => t.assignedUserId === member.id);
  const completed = memberTasks.filter((t) => t.status === "Completed").length;
  const overdue = memberTasks.filter((t) => t.status !== "Completed" && t.dueDate < today).length;
  const getProjectName = (projectId) => projects.find((p) => p.id === projectId)?.name || "Unknown project";

  const handleSave = async (values) => {
    try {
      await dispatch(updateMemberThunk({ ...member, ...values })).unwrap();
      setEditing(false);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <Link to="/team" className="flex items-center gap-1 text-sm text-slate-500 hover:text-blue-600 w-fit">
        <IoArrowBack /> Back to team
      </Link>

      {/* ----- Profile header ----- */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Avatar src={member.avatar} name={member.name} className="h-16 w-16 text-xl" />
          <div>
            <h2 className="text-2xl font-bold">{member.name}</h2>
            <p className="text-slate-500 dark:text-slate-400">{member.role}</p>
            <p className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
              <IoMailOutline /> {member.email}
            </p>
          </div>
          <Badge text={member.status} className={statusColor(member.status)} />
        </div>
        <button type="button" onClick={() => setEditing(true)}
          className="flex items-center gap-1.5 h-10 px-4 rounded-xl text-sm font-medium border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 w-fit">
          <IoPencil /> Edit
        </button>
      </div>

      {/* ----- Stats ----- */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Projects" value={memberProjects.length} icon={<IoFolder />} tone="blue" />
        <StatCard label="Tasks" value={memberTasks.length} icon={<IoClipboard />} tone="indigo" />
        <StatCard label="Completed" value={completed} icon={<IoCheckmarkCircle />} tone="green" />
        <StatCard label="Overdue" value={overdue} icon={<IoWarning />} tone="red" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* ----- Projects ----- */}
        <Panel title={`Projects (${memberProjects.length})`}>
          {memberProjects.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">Not part of any project.</p>
          ) : (
            <ul className="divide-y divide-slate-200 dark:divide-slate-800">
              {memberProjects.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                  <Link to={`/projects/${p.id}`} className="font-medium truncate hover:text-blue-600">{p.name}</Link>
                  <Badge text={p.status} className={statusColor(p.status)} />
                </li>
              ))}
            </ul>
          )}
        </Panel>

        {/* ----- Tasks ----- */}
        <Panel title={`Tasks (${memberTasks.length})`}>
          {memberTasks.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">No tasks assigned.</p>
          ) : (
            <ul className="divide-y divide-slate-200 dark:divide-slate-800">
              {memberTasks.map((t) => {
                const isOverdue = t.status !== "Completed" && t.dueDate < today;
                return (
                  <li key={t.id} className="flex items-center gap-3 py-2.5 text-sm">
                    <div className="min-w-0 flex-1">
                      <p className="font-medium truncate">{t.title}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{getProjectName(t.projectId)}</p>
                    </div>
                    <span className={`text-xs ${isOverdue ? "text-red-600 dark:text-red-400 font-medium" : "text-slate-500 dark:text-slate-400"}`}>
                      {t.dueDate}
                    </span>
                    <Badge text={t.status} className={statusColor(t.status)} />
                  </li>
                );
              })}
            </ul>
          )}
        </Panel>
      </div>

      {editing && <MemberForm member={member} onSave={handleSave} onClose={() => setEditing(false)} />}
    </div>
  );
}
