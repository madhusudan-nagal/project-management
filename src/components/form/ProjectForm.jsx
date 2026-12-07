import { useState } from "react";
import {
  IoCreateOutline,
  IoAddCircleOutline,
  IoFolderOutline,
  IoDocumentTextOutline,
  IoCalendarOutline,
  IoFlagOutline,
  IoPulseOutline,
  IoPeopleOutline,
} from "react-icons/io5";
import FormModal from "./FormModal";
import FormField from "./FormField";
import Avatar from "../Avatar";
import { inputCss, textareaCss, PRIORITY_TEXT, STATUS_TINT } from "../../utils/formStyles";
import { PROJECT_STATUS, PRIORITY } from "../../utils/constants";

const MAX_DESCRIPTION = 500;
const today = new Date().toLocaleDateString("en-CA");

export default function ProjectForm({ project, members, onSave, onClose }) {
  const [name, setName] = useState(project?.name || "");
  const [description, setDescription] = useState(project?.description || "");
  const [status, setStatus] = useState(project?.status || "Active");
  const [startDate, setStartDate] = useState(project?.startDate || today);
  const [dueDate, setDueDate] = useState(project?.dueDate || "");
  const [priority, setPriority] = useState(project?.priority || "Medium");
  const [assignedUserIds, setAssignedUserIds] = useState(project?.assignedUserIds || []);

  const isEdit = Boolean(project);

  // tick / untick a member
  const toggleMember = (id) => {
    setAssignedUserIds((current) =>
      current.includes(id) ? current.filter((x) => x !== id) : [...current, id],
    );
  };

  const handleSubmit = () => {
    onSave({ name, description, status, startDate, dueDate, priority, assignedUserIds });
  };

  return (
    <FormModal
      title={isEdit ? "Edit Project" : "New Project"}
      subtitle={isEdit ? "Update project details below" : "Fill in the details to create a project"}
      icon={isEdit ? <IoCreateOutline /> : <IoAddCircleOutline />}
      submitLabel={isEdit ? "Save Changes" : "Create Project"}
      onSubmit={handleSubmit}
      onClose={onClose}
    >
      <FormField label="Project Name" icon={<IoFolderOutline />} required>
        <input className={inputCss} value={name} onChange={(e) => setName(e.target.value)} required />
      </FormField>

      <FormField label="Description" icon={<IoDocumentTextOutline />} hint={`${description.length} / ${MAX_DESCRIPTION}`}>
        <textarea
          className={textareaCss}
          value={description}
          maxLength={MAX_DESCRIPTION}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What is this project about?"
        />
      </FormField>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField label="Start Date" icon={<IoCalendarOutline />} required>
          <input type="date" className={inputCss} value={startDate}
            onChange={(e) => setStartDate(e.target.value)} required />
        </FormField>

        <FormField label="Due Date" icon={<IoCalendarOutline />} required>
          {/* the due date can't be before the start date */}
          <input type="date" className={inputCss} value={dueDate} min={startDate}
            onChange={(e) => setDueDate(e.target.value)} required />
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField label="Status" icon={<IoPulseOutline />}>
          <select className={`${inputCss} ${STATUS_TINT[status] || ""}`} value={status}
            onChange={(e) => setStatus(e.target.value)}>
            {PROJECT_STATUS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </FormField>

        <FormField label="Priority" icon={<IoFlagOutline />}>
          <select className={`${inputCss} font-medium ${PRIORITY_TEXT[priority]}`} value={priority}
            onChange={(e) => setPriority(e.target.value)}>
            {PRIORITY.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </FormField>
      </div>

      {/* multiple members: a list of checkboxes
          (a <div>, not FormField, because FormField is a <label> and labels can't contain labels) */}
      <div className="flex flex-col gap-1.5">
        <span className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
          <IoPeopleOutline className="text-blue-600 dark:text-blue-400" />
          Team Members ({assignedUserIds.length} selected)
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto p-1">
          {members.map((m) => (
            <label
              key={m.id}
              className="flex items-center gap-2 p-2 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <input
                type="checkbox"
                checked={assignedUserIds.includes(m.id)}
                onChange={() => toggleMember(m.id)}
                className="h-4 w-4 accent-blue-600"
              />
              <Avatar src={m.avatar} name={m.name} className="h-7 w-7 text-[10px]" />
              <span className="min-w-0">
                <span className="block text-sm truncate">{m.name}</span>
                <span className="block text-xs text-slate-500 dark:text-slate-400 truncate">
                  {m.role}{m.status === "Inactive" ? " · Inactive" : ""}
                </span>
              </span>
            </label>
          ))}
        </div>
      </div>
    </FormModal>
  );
}
