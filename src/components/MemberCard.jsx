import { IoMailOutline, IoPencil, IoTrashOutline, IoEyeOutline } from "react-icons/io5";
import Avatar from "./Avatar";
import Badge from "./Badge";
import { statusColor } from "../utils/badgeStyles";

export default function MemberCard({ member, projectCount, taskCount, onView, onEdit, onDelete }) {
  return (
    <article className="flex flex-col gap-4 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-center gap-3">
        <Avatar src={member.avatar} name={member.name} className="h-12 w-12 text-base" />
        <div className="min-w-0 flex-1">
          <button type="button" onClick={onView}
            className="block text-left font-semibold truncate hover:text-blue-600 dark:hover:text-blue-400">
            {member.name}
          </button>
          <p className="text-sm text-slate-500 dark:text-slate-400 truncate">{member.role}</p>
        </div>
        <Badge text={member.status} className={statusColor(member.status)} />
      </div>

      <p className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-300 truncate">
        <IoMailOutline className="shrink-0" />
        {member.email}
      </p>

      <div className="flex items-center gap-3 mt-auto">
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {projectCount} project(s) · {taskCount} task(s)
        </span>

        <div className="flex items-center gap-1 ml-auto">
          <button type="button" onClick={onView} aria-label="View member"
            className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
            <IoEyeOutline />
          </button>
          <button type="button" onClick={onEdit} aria-label="Edit member"
            className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
            <IoPencil />
          </button>
          {onDelete && (
            <button type="button" onClick={onDelete} aria-label="Remove member"
              className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10">
              <IoTrashOutline />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
